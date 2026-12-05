import { experience } from "../data/experience";
import { links, sectionLinks } from "../data/links";
import { ExperienceCard } from "./ExperienceCard";
import { SectionHeading } from "./SectionHeading";
import { Window } from "./Window";
import styles from "./Experience.module.css";

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <Window label="Finder" bodyClassName={styles.finder}>
        <nav className={styles.sidebar} aria-label="Finder sidebar">
          <p className={styles.sidebarTitle} aria-hidden="true">
            Favorites
          </p>
          <ul className={styles.sidebarList}>
            {sectionLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  className={styles.sidebarLink}
                  href={`#${id}`}
                  aria-current={id === "experience" ? "location" : undefined}
                >
                  {capitalize(label)}
                </a>
              </li>
            ))}
            <li>
              <a
                className={styles.sidebarLink}
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé.pdf<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className={styles.content}>
          <SectionHeading id="experience-heading">experience</SectionHeading>
          <ul className={styles.grid}>
            {experience.map((entry) => (
              <li key={entry.org}>
                <ExperienceCard entry={entry} />
              </li>
            ))}
          </ul>
        </div>
      </Window>
    </section>
  );
}
