import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projectCaseHref } from "../../features/portfolio/content/projectCases";
import { projectPreview } from "../../features/portfolio/content/projectPreviews";
import type { Project, ProjectStatus } from "../../features/portfolio/model/types";
import { Card, CardContent } from "../ui/Card";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: "Terminado",
  "in-development": "En desarrollo",
  academic: "Académico",
  "technical-test": "Prueba técnica",
};

function DetailList({ title, items }: { title: string; items: string[] }): React.ReactElement {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-secondary">{title}</p>
      <ul className="list-inside list-disc space-y-1 text-sm leading-6 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectCard({ proyecto, index, specialties }: {
  proyecto: Project;
  index: number;
  specialties: string[];
}): React.ReactElement {
  const caseHref = proyecto.featured ? projectCaseHref(proyecto.slug) : null;
  const preview = projectPreview(proyecto.slug);
  const previewSrc = preview
    ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/projects/${proyecto.slug}.webp`
    : undefined;

  return (
    <Card className="transition duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_rgba(0,0,0,0.24)]">
      <CardContent className="space-y-5 p-5 sm:p-7">
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.26em] text-secondary">
              Proyecto {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="text-2xl font-semibold text-foreground">{proyecto.title}</h3>
          </div>
          <span className="self-start whitespace-nowrap border border-border bg-background px-2 py-1 text-xs uppercase tracking-[0.14em] text-accent">
            {STATUS_LABELS[proyecto.status]}
          </span>
        </div>

        {preview && previewSrc && (
          <figure className="overflow-hidden border border-border/70 bg-background">
            <Image src={previewSrc} alt={preview.alt} width={864} height={540}
              className="aspect-[8/5] w-full object-cover" loading="lazy" />
            <figcaption className="border-t border-border/50 px-3 py-2 text-xs text-muted-foreground">
              {preview.source}
            </figcaption>
          </figure>
        )}

        <p className="text-base leading-7 text-muted-foreground">
          {preview?.tryThis ?? proyecto.summary}
        </p>

        <div className="flex flex-wrap gap-2.5">
          {proyecto.demoUrl && (
            <a href={proyecto.demoUrl} target="_blank" rel="noopener noreferrer"
              aria-label={`Probar demo de ${proyecto.title}`}
              className="inline-flex items-center gap-1.5 border-2 border-border bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-accent hover:text-accent-foreground">
              Probar demo <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
          {caseHref && (
            <Link href={caseHref} aria-label={`Ver caso de ${proyecto.title}`}
              className={`border-2 border-border px-4 py-2.5 text-sm font-bold hover:bg-accent hover:text-accent-foreground ${proyecto.demoUrl ? "bg-background text-foreground" : "bg-primary text-primary-foreground"}`}>
              Ver caso de estudio
            </Link>
          )}
          {proyecto.repositoryUrl && (
            <a href={proyecto.repositoryUrl} target="_blank" rel="noopener noreferrer"
              className="border-2 border-transparent px-3 py-2.5 text-sm font-semibold text-muted-foreground underline underline-offset-4 hover:text-primary">
              Repositorio
            </a>
          )}
        </div>

        <details className="group border-t border-border/60 pt-4">
          <summary className="cursor-pointer list-none text-sm font-bold uppercase tracking-[0.16em] text-primary marker:hidden">
            <span className="group-open:hidden">Ver detalle técnico +</span>
            <span className="hidden group-open:inline">Ocultar detalle técnico −</span>
          </summary>
          {preview && <p className="mt-4 text-sm leading-6 text-muted-foreground">{proyecto.summary}</p>}
        <div className="mt-4 grid gap-4 border-y border-border/50 py-4 text-base md:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-secondary">Stack</p>
            <p className="text-muted-foreground">{proyecto.stack.join(" · ")}</p>
          </div>
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-secondary">Arquitectura</p>
            <p className="text-muted-foreground">{proyecto.architecture ?? "En definición"}</p>
          </div>
        </div>

          {specialties.length > 0 && (
            <ul aria-label="Áreas" className="mt-4 flex flex-wrap gap-2">
              {specialties.map((specialty) => (
                <li key={specialty} className="border border-border/70 bg-muted/50 px-2 py-1 text-xs text-muted-foreground">
                  {specialty}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-secondary">Problema</p>
                <p className="text-base leading-8 text-muted-foreground">{proyecto.problem}</p>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-secondary">Solución</p>
                <p className="text-base leading-8 text-muted-foreground">{proyecto.solution}</p>
              </div>
              {proyecto.patterns && <DetailList title="Patrones" items={proyecto.patterns} />}
              <DetailList title="Decisiones técnicas" items={proyecto.technicalDecisions} />
            </div>
            <div className="space-y-5">
              <DetailList title="Seguridad" items={proyecto.security} />
              <DetailList title="Pruebas" items={proyecto.testing} />
              <DetailList title="CI/CD" items={proyecto.cicd} />
              {proyecto.limitations?.length > 0 && <DetailList title="Limitaciones" items={proyecto.limitations} />}
              <DetailList title="Próximos pasos" items={proyecto.nextSteps} />
            </div>
          </div>
        </details>
      </CardContent>
    </Card>
  );
}
