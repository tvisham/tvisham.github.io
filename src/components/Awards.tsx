import type { CSSProperties } from "react";
import { awards, type Award } from "../data/awards";
import { useInView } from "../hooks/useInView";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";
import styles from "./Awards.module.css";

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-heading" className={styles.awards}>
      <div className={styles.heading}>
        <SectionHeading id="awards-heading" highlight size="large">
          awards
        </SectionHeading>
        <p className={styles.count}>{awards.length} notifications</p>
      </div>

      <ul className={styles.stack}>
        {awards.map((award, index) => (
          <Banner key={award.title} award={award} index={index} />
        ))}
      </ul>
    </section>
  );
}

function Banner({ award, index }: { award: Award; index: number }) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const style = { "--delay": `${(index % 3) * 70}ms` } as CSSProperties;

  return (
    <li ref={ref} className={styles.banner} data-visible={inView} style={style}>
      <span className={styles.tile} style={{ backgroundColor: award.color }}>
        <Icon name={award.icon} size={22} />
      </span>
      <div className={styles.text}>
        <h3 className={styles.title}>{award.title}</h3>
        <p className={styles.detail}>{award.detail}</p>
      </div>
      {award.date && <p className={styles.date}>{award.date}</p>}
    </li>
  );
}
