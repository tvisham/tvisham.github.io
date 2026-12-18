import { links, sectionLinks } from "../data/links";
import { profile } from "../data/profile";
import { Dock } from "./Dock";
import { Folder } from "./Folder";
import { Icon } from "./Icon";
import { Picture } from "./Picture";
import { Window } from "./Window";
import styles from "./Hero.module.css";

const heroFolders = sectionLinks.filter(({ id }) => id !== "skills");

export function Hero() {
  const urlBar = (
    <span className={styles.url}>
      <Icon name="lock" size={12} />
      {profile.domain}
    </span>
  );

  return (
    <header className={styles.hero}>
      <Window titleBarContent={urlBar} bodyClassName={styles.body}>
        <div className={styles.group}>
          <div className={styles.intro}>
            <p className={styles.bubble}>{profile.tagline}</p>
            <h1 className={styles.name}>
              <span className={styles.line}>{profile.firstName}</span>
              <span className={styles.line}>
                <mark>{profile.lastName}</mark>
              </span>
            </h1>
            <p className={styles.tagline}>Building software. Thinking quantitatively.</p>
            <nav aria-label="Sections" className={styles.nav}>
              <ul className={styles.folders}>
                {heroFolders.map(({ id, label }) => (
                  <li key={id}>
                    <Folder label={label} href={`#${id}`} />
                  </li>
                ))}
                <li>
                  <Folder label="resume.pdf" href={links.resume} variant="yellow" external />
                </li>
              </ul>
            </nav>
          </div>

          <figure className={styles.photo}>
            <Picture
              src={profile.photo}
              alt="Portrait of Tvisha Mishra"
              placeholder="me.jpg"
              className={styles.photoImage}
              eager
            />
            <figcaption className={styles.caption}>me.jpg</figcaption>
          </figure>
        </div>

        <Dock />
      </Window>
    </header>
  );
}
