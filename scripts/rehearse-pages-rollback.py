"""Rehearse recovery of a validated static Pages export without deploying it."""

import argparse
from functools import partial
from hashlib import sha256
from http.client import HTTPConnection
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from shutil import rmtree
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread
from zipfile import ZIP_DEFLATED, ZipFile

CASES = (
    "detection-engineering-lab", "developer-community-platform",
    "digital-banking-platform", "real-time-operations-center", "secure-service-desk",
)
PUBLIC_FILES = {
    "404.html", "404/index.html", "data.json", "assets/money-free-flex-logo.png",
}
BRAND_FILES = {
    f"brand/{name}.svg"
    for name in ("normal", "oscuro", "amber-terminal", "cyber-magenta", "averno")
}
PROJECT_CAPTURES = {f"assets/projects/{slug}.webp" for slug in CASES}
CVS = {f"cv/{name}.pdf" for name in ("ciberseguridad", "cloud", "full-stack")}
ROUTES = ("", "ciberseguridad/", "cloud/", *(f"proyectos/{slug}/" for slug in CASES))
REQUIRED = PUBLIC_FILES | CVS | {path + "index.html" for path in ROUTES} | {"_not-found/index.html"}
PAYLOAD_DIRS = {"", "ciberseguridad", "cloud", "_not-found", *(f"proyectos/{slug}" for slug in CASES)}
NEXT_ASSET = re.compile(r"_next/static/[A-Za-z0-9_-]+/[A-Za-z0-9_.-]+\.(?:js|css)")
NEXT_PAYLOAD = re.compile(r"(?:index|__next\.[A-Za-z0-9_.$-]+)\.txt")
SITE_PATH = "/mi-portafolio/"


def allowed(name: str) -> bool:
    parent, _, filename = name.rpartition("/")
    return (
        name in REQUIRED or name in BRAND_FILES or name in PROJECT_CAPTURES
        or bool(NEXT_ASSET.fullmatch(name))
        or (parent in PAYLOAD_DIRS and bool(NEXT_PAYLOAD.fullmatch(filename)))
    )


def snapshot(root: Path) -> dict[str, str]:
    files = {}
    for path in sorted(root.rglob("*")):
        if path.is_symlink():
            raise ValueError(f"Enlace simbólico en salida: {path.relative_to(root)}")
        if path.is_dir():
            continue
        name = path.relative_to(root).as_posix()
        if not path.is_file() or not allowed(name):
            raise ValueError(f"Archivo fuera de la lista permitida: {name}")
        files[name] = sha256(path.read_bytes()).hexdigest()
    missing = REQUIRED - files.keys()
    if missing:
        raise ValueError(f"Faltan archivos públicos requeridos: {sorted(missing)}")
    return files


def verify(root: Path, expected: dict[str, str]) -> None:
    actual = snapshot(root)
    failures = sorted(name for name in expected.keys() | actual.keys() if expected.get(name) != actual.get(name))
    if failures:
        raise ValueError("SHA-256/archivo no coincide: " + ", ".join(failures))


def archive(root: Path, output: Path, manifest: dict[str, str]) -> None:
    with ZipFile(output, "w", compression=ZIP_DEFLATED) as bundle:
        for name in manifest:
            bundle.write(root / name, name)


def deploy_to_stage(bundle_path: Path, target: Path, manifest: dict[str, str]) -> None:
    # Extraction is confined to a fresh, disposable path. Reject unsafe/unexpected
    # ZIP entries and duplicate names rather than extracting a generic archive.
    if target.exists():
        rmtree(target)
    target.mkdir()
    with ZipFile(bundle_path) as bundle:
        names = bundle.namelist()
        if sorted(names) != sorted(manifest):
            raise ValueError("El paquete no coincide con el manifiesto.")
        for name in names:
            if not allowed(name):
                raise ValueError("Ruta no permitida en el paquete.")
            path = target / name
            path.parent.mkdir(parents=True, exist_ok=True)
            body = bundle.read(name)
            if sha256(body).hexdigest() != manifest[name]:
                raise ValueError(f"SHA-256 no coincide al recuperar {name}.")
            path.write_bytes(body)
    verify(target, manifest)


def check_export(script: Path, target: Path) -> None:
    subprocess.run(["node", str(script), str(target)], check=True)


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, _format, *args):
        pass


def http_smoke(stage: Path, manifest: dict[str, str]) -> None:
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(stage.parent))) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        client = HTTPConnection("127.0.0.1", server.server_port, timeout=3)
        try:
            html = (stage / "index.html").read_text(encoding="utf-8")
            static = set(re.findall(r'/(?:mi-portafolio/)(_next/static/[A-Za-z0-9_.\-/]+\.(?:js|css))"', html))
            if not static or not any(name.endswith(".js") for name in static) or not any(name.endswith(".css") for name in static):
                raise ValueError("No se encontraron las referencias JS y CSS publicadas.")
            for url, name in [
                *((path, path + "index.html") for path in ROUTES),
                *((path, path) for path in sorted(CVS | static | ((BRAND_FILES | PROJECT_CAPTURES) & manifest.keys()))),
            ]:
                client.request("GET", SITE_PATH + url)
                response = client.getresponse()
                if response.status != 200 or sha256(response.read()).hexdigest() != manifest.get(name):
                    raise ValueError(f"Respuesta HTTP o bytes incorrectos: {SITE_PATH}{url}")
        finally:
            client.close()
            server.shutdown()
            thread.join()


def rehearse(baseline_repo: Path, candidate_repo: Path) -> None:
    baseline, candidate = baseline_repo / "out", candidate_repo / "out"
    prior, next_release = snapshot(baseline), snapshot(candidate)
    baseline_checker = baseline_repo / "scripts/check-export.mjs"
    current_checker = candidate_repo / "scripts/check-export.mjs"
    # The baseline workflow runs the baseline revision's own export checks
    # before this script. Its full snapshot is retained as the rollback target.
    check_export(current_checker, candidate)
    for name in sorted(CVS):
        baseline_committed = subprocess.check_output(["git", "show", f"HEAD:public/{name}"], cwd=baseline_repo)
        candidate_committed = subprocess.check_output(["git", "show", f"HEAD:public/{name}"], cwd=candidate_repo)
        if not (
            baseline_committed == candidate_committed
            == (baseline / name).read_bytes()
            == (candidate / name).read_bytes()
        ):
            raise ValueError(f"El ensayo requiere conservar los bytes del CV público: {name}")
    print("PASS: Los tres PDF exportados coinciden con sus copias en ambos commits.", flush=True)

    with TemporaryDirectory(prefix="portfolio-pages-recovery-") as temp:
        root = Path(temp)
        base_zip, candidate_zip = root / "known-good.zip", root / "candidate.zip"
        archive(baseline, base_zip, prior)
        archive(candidate, candidate_zip, next_release)
        stage = root / "mi-portafolio"
        deploy_to_stage(base_zip, stage, prior)
        http_smoke(stage, prior)
        print(f"PASS: Base verificada por HTTP interno; {len(prior)} archivos en el manifiesto.", flush=True)

        deploy_to_stage(candidate_zip, stage, next_release)
        (stage / "index.html").write_bytes(b"<p>Falla sintetica de staging.</p>\n")
        try:
            verify(stage, next_release)
        except ValueError as error:
            if str(error) != "SHA-256/archivo no coincide: index.html":
                raise
        else:
            raise RuntimeError("La verificación no detectó el archivo alterado.")
        print("PASS: La verificación detectó exactamente index.html alterado en staging.", flush=True)

        deploy_to_stage(base_zip, stage, prior)
        verify(stage, prior)
        check_export(baseline_checker, stage)
        http_smoke(stage, prior)
        print("PASS: Restauración exacta del paquete base y nueva verificación HTTP de rutas, JS/CSS y CV.", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("baseline", type=Path)
    parser.add_argument("candidate", type=Path)
    args = parser.parse_args()
    rehearse(args.baseline.resolve(), args.candidate.resolve())


if __name__ == "__main__":
    main()
