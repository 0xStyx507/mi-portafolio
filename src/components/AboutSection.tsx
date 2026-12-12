import React from 'react';
import { ArrowDown } from 'lucide-react';
import ProfileNav from '../features/portfolio/components/ProfileNav';
import { PROFILES, type ProfileId } from '../features/portfolio/content/profiles';
import { PortfolioLink as Enlace } from '../features/portfolio/model/types';

interface AboutSectionProps {
    profileId: ProfileId;
    enlaces: Enlace[];
    id?: string;
}

export default function AboutSection({ profileId, enlaces, id = "about" }: AboutSectionProps): React.ReactElement {
    const profile = PROFILES[profileId];
    const cvPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv/${profile.cv}`;
    const enlacesValidos = enlaces.filter((enlace) => enlace.url && enlace.url !== '#');

    return (
        <section id={id} className="px-4 pb-10 pt-24 md:px-8 md:pt-28">
            <div className="section-shell mx-auto max-w-7xl p-6 md:p-10">
                <div className="border-b-2 border-border/60 pb-8 md:pb-10">
                    <span className="section-label">Perfil profesional</span>
                    <div className="mt-5"><ProfileNav active={profileId} /></div>
                </div>

                <div className="grid gap-10 py-8 md:py-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,0.65fr)] lg:items-start">
                    <div className="min-w-0 space-y-8">
                        <h2 className="title-display max-w-4xl text-5xl text-primary md:text-6xl">
                            {profile.title}
                        </h2>

                        <p className="max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl">
                            {profile.summary}
                        </p>

                        <div className="flex flex-wrap gap-3 sm:gap-4">
                            <a href="#proyectos" className="inline-flex items-center border-2 border-border bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:bg-accent hover:text-accent-foreground">
                                Ver proyectos y demos <ArrowDown className="ml-2 size-4" aria-hidden="true" />
                            </a>
                            <a href={cvPath} download className="inline-flex items-center border-2 border-border bg-card px-5 py-3 text-sm font-bold text-foreground hover:bg-accent hover:text-accent-foreground">
                                Descargar CV {profile.label} (PDF)
                            </a>
                            {enlacesValidos.map((enlace, index) => (
                                <a
                                    key={`${enlace.label}-${index}`}
                                    href={enlace.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center border-2 border-border bg-card px-5 py-3 text-sm font-bold uppercase tracking-[0.18em] text-foreground transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground hover:shadow-[6px_6px_0_rgba(0,0,0,0.28)]"
                                >
                                    {enlace.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <aside className="section-shell min-w-0 p-5 md:p-6">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-accent">
                            Estado del perfil
                        </p>
                        <ul className="space-y-4 text-base leading-7 text-muted-foreground">
                            <li><span className="font-bold text-foreground">Rol profesional:</span> {profile.title}</li>
                            <li><span className="font-bold text-foreground">Qué muestran los proyectos:</span> {profile.projectContext}</li>
                            <li><span className="font-bold text-foreground">Forma de trabajo:</span> desarrollo, validación y documentación.</li>
                        </ul>
                    </aside>
                </div>

            </div>
        </section>
    );
}
