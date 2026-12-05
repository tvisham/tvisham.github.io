import { profile } from "../data/profile";
import { Picture } from "./Picture";
import { RichText } from "./RichText";
import { Window } from "./Window";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={styles.about}>
      <Window label="about_me.txt" className={styles.card}>
        <h2 id="about-heading" className={styles.greeting}>
          Hi! I&apos;m <span className={styles.name}>TVISHA MISHRA</span>
        </h2>
        <p className={styles.intro}>
          <RichText content={profile.intro} />
        </p>
      </Window>

      <Window label="Maps" className={styles.card}>
        <Picture
          src={profile.map}
          alt="Map showing Urbana-Champaign, Illinois"
          placeholder="map.png"
          className={styles.map}
        />
        <p className={styles.location}>{profile.location}</p>
        <p className={styles.hometown}>{profile.hometown}</p>
      </Window>
    </section>
  );
}
