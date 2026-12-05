import { skills } from "../data/skills";
import { SectionHeading } from "./SectionHeading";
import { Window } from "./Window";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <Window label="Notes" bodyClassName={styles.note}>
        <SectionHeading id="skills-heading">skills</SectionHeading>
        <div className={styles.columns}>
          {skills.map((group) => (
            <div key={group.title}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Window>
    </section>
  );
}
