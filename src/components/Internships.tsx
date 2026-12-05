import { internships } from "../data/internships";
import { links, sectionLinks } from "../data/links";
import { InternshipCard } from "./InternshipCard";
import { SectionHeading } from "./SectionHeading";
import { Window } from "./Window";
import styles from "./Internships.module.css";

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function Internships() {
  return (
    <section id="internships" aria-labelledby="internships-heading">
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
                  aria-current={id === "internships" ? "location" : undefined}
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
          <SectionHeading id="internships-heading">internships</SectionHeading>
          <ul className={styles.grid}>
            {internships.map((internship) => (
              <li key={internship.org}>
                <InternshipCard internship={internship} />
              </li>
            ))}
          </ul>
        </div>
      </Window>
    </section>
  );
}
