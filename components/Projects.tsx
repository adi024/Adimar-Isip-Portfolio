"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectDetail } from "@/components/ProjectDetail";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/projects";

export function Projects() {
  const [selected, setSelected] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const project = projects.find((item) => item.slug === selected) ?? null;

  useEffect(() => {
    if (!selected || !panelRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    panelRef.current.focus({ preventScroll: true });
  }, [selected]);

  const toggle = (slug: string) => setSelected((current) => (current === slug ? null : slug));

  const close = () => {
    const slug = selected;
    setSelected(null);
    if (slug) document.getElementById(`view-${slug}`)?.focus();
  };

  return (
    <Section
      id="projects"
      title="Featured Projects"
      intro="Three demonstration projects I'm planning to build. Each one is labelled with its real status, so you can see what exists and what is still a proposal."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((item) => (
          <li key={item.slug} className="reveal">
            <ProjectCard project={item} expanded={item.slug === selected} onToggle={toggle} />
          </li>
        ))}
      </ul>

      <p className="mt-5 text-sm text-muted">
        More demonstration projects will be added here as I build them.
      </p>

      <div
        id="project-detail"
        ref={panelRef}
        tabIndex={-1}
        role="region"
        aria-labelledby={project ? "project-detail-title" : undefined}
        hidden={!project}
        className="mt-10 scroll-mt-24 outline-none"
      >
        {project ? <ProjectDetail key={project.slug} project={project} onClose={close} /> : null}
      </div>
    </Section>
  );
}
