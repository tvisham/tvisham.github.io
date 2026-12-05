import styles from "./Folder.module.css";

type FolderProps = {
  label: string;
  href: string;
  variant?: "pink" | "yellow";
  external?: boolean;
};

export function Folder({ label, href, variant = "pink", external = false }: FolderProps) {
  return (
    <a
      className={`${styles.folder} ${styles[variant]}`}
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      <svg className={styles.icon} viewBox="0 0 64 52" aria-hidden="true" focusable="false">
        <path
          className={styles.back}
          d="M0 6a6 6 0 0 1 6-6h16l6 6h30a6 6 0 0 1 6 6v34a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
        />
        <path
          className={styles.front}
          d="M0 16a4 4 0 0 1 4-4h56a4 4 0 0 1 4 4v30a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
        />
      </svg>
      <span className={styles.label}>
        {label}
        {external && <span className="visually-hidden"> (opens in a new tab)</span>}
      </span>
    </a>
  );
}
