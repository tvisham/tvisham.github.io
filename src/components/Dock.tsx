import { links, mailto } from "../data/links";
import { Icon, type IconName } from "./Icon";
import styles from "./Dock.module.css";

type DockItem = {
  label: string;
  href: string;
  icon: IconName;
  tile: "light" | "dark" | "linkedin" | "resume";
};

const items: DockItem[] = [
  { label: "Email Tvisha (Gmail)", href: mailto(), icon: "gmail", tile: "light" },
  { label: "GitHub profile", href: links.github, icon: "github", tile: "dark" },
  { label: "LinkedIn profile", href: links.linkedin, icon: "linkedin", tile: "linkedin" },
  { label: "Résumé (PDF)", href: links.resume, icon: "document", tile: "resume" },
];

export function Dock() {
  return (
    <nav className={styles.dock} aria-label="Contact links">
      <ul className={styles.list}>
        {items.map(({ label, href, icon, tile }) => {
          const external = !href.startsWith("mailto:");
          return (
            <li key={label}>
              <a
                className={`${styles.item} ${styles[tile]}`}
                href={href}
                aria-label={external ? `${label}, opens in a new tab` : label}
                title={label}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <Icon name={icon} size={28} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
