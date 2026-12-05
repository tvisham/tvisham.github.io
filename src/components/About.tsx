import { profile } from "../data/profile";
import { Currently } from "./Currently";
import { Icon } from "./Icon";
import { OnRepeat } from "./OnRepeat";
import { Picture } from "./Picture";
import { RichText } from "./RichText";
import { Window } from "./Window";
import styles from "./About.module.css";

function Education() {
  const { school, degree, minor, graduation, gpa, coursework } = profile.education;

  return (
    <div className={styles.education} aria-label="Education" role="group">
      <Icon name="graduationCap" size={22} className={styles.educationIcon} />
      <div>
        <p className={styles.school}>{school}</p>
        <p>{[degree, minor].filter(Boolean).join(" · ")}</p>
        <p className={styles.graduation}>{graduation}</p>
        {gpa && <p className={styles.graduation}>GPA {gpa}</p>}
        {coursework && coursework.length > 0 && (
          <p className={styles.graduation}>Coursework: {coursework.join(", ")}</p>
        )}
      </div>
    </div>
  );
}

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
          <Education />
        </Window>
      </div>

      {/* Pieces stuck onto the desktop, slightly overlapping. */}
      <div className={styles.collage}>
        <div className={`${styles.piece} ${styles.postcardPiece}`}>
          <Window label="Photos" className={styles.card} bodyClassName={styles.postcardBody}>
            <Picture
              src={profile.postcard}
              alt="Greetings from Seattle postcard"
              placeholder="seattle-postcard.jpg"
              className={styles.postcard}
            />
            <p className={styles.hometown}>{profile.hometown}</p>
          </Window>
        </div>
        <div className={`${styles.piece} ${styles.notePiece}`}>
          <Currently />
        </div>
        <div className={`${styles.piece} ${styles.musicPiece}`}>
          <OnRepeat />
        </div>
      </div>
    </section>
  );
}
