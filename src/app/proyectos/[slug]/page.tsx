import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import data from "../../../../public/data.json";
import { PROJECT_CASES, projectCaseHref } from "../../../features/portfolio/content/projectCases";
import { validatePortfolioData } from "../../../features/portfolio/model/portfolioDataSchema";

const catalog = validatePortfolioData(data);
const cases = catalog.proyectos.filter(
  (project) => project.visible !== false && project.featured && projectCaseHref(project.slug),
);
type CaseProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseProps): Promise<Metadata> {
  const { slug } = await params;
  const project = cases.find((entry) => entry.slug === slug);
  return project ? { title: `${project.title} | Abdiel Bernal`, description: project.summary } : {};
}

const secondaryLink = "inline-flex border-2 border-border px-4 py-2 text-sm font-bold text-primary hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2";

export default async function ProjectCasePage({ params }: CaseProps) {
  const { slug } = await params;
  const project = cases.find((entry) => entry.slug === slug);
  const detail = project ? PROJECT_CASES[project.slug] : undefined;
  if (!project || !detail) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 md:px-8 md:py-12">
      <Link href="/" className={secondaryLink}>Volver al portafolio</Link>
      <article className="section-shell mt-5 space-y-8 break-words p-5 md:p-9">
        <header className="space-y-4 border-b border-border/60 pb-6">
          <span className="section-label">{project.origin === "technical-test" ? "Caso de estudio · Prueba técnica" : "Caso de estudio"}</span>
          <h1 className="title-display text-4xl text-primary md:text-6xl">{project.title}</h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">{project.summary}</p>
        </header>
        <section className="space-y-3" aria-labelledby="construccion">
          <h2 id="construccion" className="text-2xl font-bold text-primary">Qué construí</h2>
          <p>{detail.contribution}</p>
          <p className="text-muted-foreground"><strong>Stack:</strong> {project.stack.join(" · ")}</p>
          {project.architecture && <p className="text-muted-foreground"><strong>Arquitectura:</strong> {project.architecture}</p>}
        </section>
        <section className="space-y-3" aria-labelledby="recorrido">
          <h2 id="recorrido" className="text-2xl font-bold text-primary">Recorrido del usuario</h2>
          <ol className="list-decimal space-y-2 pl-6">{detail.flow.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
        <section className="space-y-3" aria-labelledby="validacion">
          <h2 id="validacion" className="text-2xl font-bold text-primary">Qué validé</h2>
          <p>{detail.verified}</p>
          {detail.evidence && <a href={detail.evidence} className={secondaryLink}>Ver evidencia en GitHub Actions</a>}
        </section>
        <section className="space-y-3 border-t border-border/60 pt-6" aria-labelledby="demo">
          <h2 id="demo" className="text-2xl font-bold text-primary">Qué puedes probar</h2>
          <p>{detail.demoNote}</p>
          <div className="flex flex-wrap gap-3">
            {project.demoUrl && <a href={project.demoUrl} className={secondaryLink}>Abrir demo simulada</a>}
            {project.repositoryUrl && <a href={project.repositoryUrl} className={secondaryLink}>Ver repositorio público</a>}
          </div>
        </section>
      </article>
    </main>
  );
}
