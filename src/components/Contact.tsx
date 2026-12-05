import { contact, links, mailto } from "../data/links";
import { SectionHeading } from "./SectionHeading";
import { Window } from "./Window";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className={styles.contact}>
      <div className={styles.headingWrap}>
        <SectionHeading id="contact-heading" highlight size="large">
          say hi
        </SectionHeading>
      </div>

      <Window label="New Message" bodyClassName={styles.message}>
        <dl className={styles.fields}>
          <div className={styles.field}>
            <dt>To:</dt>
            <dd>
              <a href={mailto()}>{links.email}</a>
            </dd>
          </div>
          <div className={styles.field}>
            <dt>Subject:</dt>
            <dd>{contact.subject}</dd>
          </div>
        </dl>

        <div className={styles.compose}>
          <p className={styles.availability}>{contact.availability}</p>
          <p>
            Find me on{" "}
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{" "}
            and{" "}
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
        </div>

        <div className={styles.actions}>
          <a className={styles.send} href={mailto(contact.subject)}>
            Send
          </a>
        </div>
      </Window>
    </section>
  );
}
