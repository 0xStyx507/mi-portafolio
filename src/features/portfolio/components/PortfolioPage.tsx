"use client";

import React from "react";
import Navbar from "../../../components/ui/Navbar";
import AboutSection from "../../../components/AboutSection";
import ProjectsSection from "../../../components/ProjectsSection";
import EducationSection from "../../../components/EducationSection";
import ExperienceSection from "../../../components/ExperienceSection";
import ContactSection from "../../../components/ContactSection";
import FooterSection from "../../../components/FooterSection";
import SkillsSection from "../../../components/SkillsSection";
import { PROFILE_ONLY_PROJECTS, PROFILE_PROJECT_SUMMARIES, PROFILES, type ProfileId } from "../content/profiles";
import type { PortfolioData } from "../model/types";

export default function PortfolioPage({
  profileId,
  data,
}: {
  profileId: ProfileId;
  data: PortfolioData;
}): React.ReactElement {
  const emailDestino =
    data.enlaces.find((enlace) => enlace.url.startsWith("mailto:"))?.url.replace("mailto:", "") ??
    "";

  const profile = PROFILES[profileId];
  const slugs: readonly string[] | null = profile.projects;
  const summaries = PROFILE_PROJECT_SUMMARIES[profileId];
  const projects = data.proyectos
    .filter((project) => {
      const onlyProfile = PROFILE_ONLY_PROJECTS[project.slug];
      return (!onlyProfile || onlyProfile === profileId) && (!slugs || slugs.includes(project.slug));
    })
    .map((project) => ({ ...project, summary: summaries[project.slug] ?? project.summary }));

  return (
    <div className="min-h-screen bg-background pt-20 text-foreground">
      <Navbar />

      <AboutSection profileId={profileId} enlaces={data.enlaces} />
      <SkillsSection skills={data.skills[profileId]} profileLabel={profile.label} />
      <ProjectsSection key={profileId} proyectos={projects} />
      <EducationSection formacion={data.formacion} />
      <ExperienceSection experiencia={data.experiencia} />
      <ContactSection emailDestino={emailDestino} />
      <FooterSection nombre={data.nombre} añoPie={data.añoPie} />
    </div>
  );
}
