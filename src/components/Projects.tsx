import { useState, type FocusEvent } from "react";
import { projects, type Project } from "../data/projects";
import { isLiveUrl } from "../lib/urls";
import { Icon } from "./Icon";
import { Picture } from "./Picture";
import { SectionHeading } from "./SectionHeading";
import { Window } from "./Window";
import styles from "./Projects.module.css";

const isExternal = (href: string) => href.startsWith("http");

function StackTags({ stack }: { stack: string[] }) {
  return (
    <ul className={styles.tags}>
      {stack.map((tech) => (
        <li key={tech} className={styles.tag}>
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [showStack, setShowStack] = useState(false);
  const links = project.links.filter(({ href }) => isLiveUrl(href));

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setShowStack(false);
  };

  return (
    <div
      className={styles.card}
      data-show-stack={showStack || undefined}
      onMouseEnter={() => setShowStack(true)}
      onMouseLeave={() => setShowStack(false)}
      onFocus={() => setShowStack(true)}
      onBlur={handleBlur}
    >
      <Window label={project.fileName} className={styles.window}>
        <div className={styles.media}>
          <Picture
            src={project.image}
            still={project.still}
            alt={project.imageAlt ?? `Screenshot of ${project.name}`}
            placeholder={`${project.name} screenshot`}
            className={styles.screenshot}
          />
          <div className={styles.overlay} role="group" aria-label={`${project.name} built with`}>
            <p className={styles.overlayLabel}>built with</p>
            <StackTags stack={project.stack} />
          </div>
        </div>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.summary}>{project.description}</p>
        {/* Touch screens have no hover, so the stack sits in the card instead. */}
        <div className={styles.touchStack} aria-hidden="true">
          <StackTags stack={project.stack} />
        </div>
        <ul className={styles.results}>
          {project.results.map((result) => (
            <li key={result}>{result}</li>
          ))}
        </ul>
        <ul className={styles.links}>
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                className={styles.link}
                href={href}
                {...(isExternal(href) && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {label}
                <span className="visually-hidden">
                  {" "}
                  for {project.name}
                  {isExternal(href) && " (opens in a new tab)"}
                </span>
                <Icon name="arrowUpRight" size={14} />
              </a>
            </li>
          ))}
        </ul>
      </Window>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className={styles.heading}>
        <SectionHeading id="projects-heading" highlight size="large">
          projects
        </SectionHeading>
        <p className={styles.bubble}>things I&apos;ve built</p>
      </div>

      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
