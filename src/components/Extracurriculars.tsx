import { useState } from "react";
import { extracurriculars } from "../data/extracurriculars";
import { displayDomain, isLiveUrl } from "../lib/urls";
import { SectionHeading } from "./SectionHeading";
import { Window } from "./Window";
import styles from "./Extracurriculars.module.css";

const conversationId = "extracurricular-conversation";

export function Extracurriculars() {
  const [selectedId, setSelectedId] = useState(extracurriculars[0]?.id);
  const selected = extracurriculars.find(({ id }) => id === selectedId);
  const links = selected?.links?.filter(({ url }) => isLiveUrl(url)) ?? [];

  return (
    <section id="extracurriculars" aria-labelledby="extracurriculars-heading">
      <Window label="Messages" bodyClassName={styles.body}>
        <div className={styles.header}>
          <SectionHeading id="extracurriculars-heading">extracurriculars</SectionHeading>
        </div>

        <div className={styles.messages}>
          <ul className={styles.threads} aria-label="Organizations">
            {extracurriculars.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.thread}
                  aria-pressed={item.id === selectedId}
                  aria-controls={conversationId}
                  onClick={() => setSelectedId(item.id)}
                >
                  {item.logo ? (
                    <img className={styles.logo} src={item.logo} alt={`${item.org} logo`} />
                  ) : (
                    <span
                      className={styles.badge}
                      style={{ backgroundColor: item.badgeColor }}
                      aria-hidden="true"
                    >
                      {item.badge}
                    </span>
                  )}
                  <span className={styles.threadText}>
                    <span className={styles.threadName}>{item.org}</span>
                    <span className={styles.preview}>{item.messages[0]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div
            id={conversationId}
            className={styles.conversation}
            aria-live="polite"
            aria-label={selected ? `Conversation with ${selected.org}` : undefined}
            role="region"
          >
            {selected && (
              <>
                <h3 className={styles.conversationTitle}>
                  {selected.org} · {selected.role} · {selected.dates}
                </h3>
                <ul className={styles.bubbles}>
                  {selected.messages.map((message) => (
                    <li key={message} className={styles.bubble}>
                      {message}
                    </li>
                  ))}
                  {links.map(({ label, url }) => (
                    <li key={url} className={styles.attachment}>
                      <a
                        className={styles.linkPreview}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className={styles.linkText}>
                          <span className={styles.linkLabel}>{label}</span>
                          <span className={styles.linkDomain}>{displayDomain(url)}</span>
                        </span>
                        <span className={styles.linkArrow} aria-hidden="true">
                          ↗
                        </span>
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </Window>
    </section>
  );
}
