import { profile } from "../data/profile";
import { Picture } from "./Picture";
import { RichText } from "./RichText";
import { Window } from "./Window";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={styles.about}>
      <div className={styles.introCard}>
        {profile.pennant && (
          <img className={styles.pennant} src={profile.pennant} alt="" aria-hidden="true" />
        )}
        <Window label="about_me.txt" className={styles.card} bodyClassName={styles.introBody}>
          <h2 id="about-heading" className={styles.greeting}>
            Hi! I&apos;m <span className={styles.name}>TVISHA MISHRA</span>
          </h2>
          <p className={styles.intro}>
            <RichText content={profile.intro} />
          </p>
        </Window>
      </div>

      <Window label="Photos" className={styles.card} bodyClassName={styles.postcardBody}>
        <Picture
          src={profile.postcard}
          alt="Greetings from Seattle postcard"
          placeholder="seattle-postcard.jpg"
          className={styles.postcard}
        />
        <p className={styles.hometown}>{profile.hometown}</p>
      </Window>
    </section>
  );
}
