import { projects } from "../data/projects";
import { Icon } from "./Icon";
import { Picture } from "./Picture";
import { SectionHeading } from "./SectionHeading";
import { Window } from "./Window";
import styles from "./Projects.module.css";

const isExternal = (href: string) => href.startsWith("http");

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
            <Window label={project.fileName} className={styles.window}>
              <Picture
                src={project.image}
                still={project.still}
                alt={project.imageAlt ?? `Screenshot of ${project.name}`}
                placeholder={`${project.name} screenshot`}
                className={styles.screenshot}
              />
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.summary}>{project.summary}</p>
              <ul className={styles.links}>
                {project.links.map(({ label, href }) => (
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
          </li>
        ))}
      </ul>
    </section>
  );
}
