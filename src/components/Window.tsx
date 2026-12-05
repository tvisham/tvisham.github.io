import type { ReactNode } from "react";
import { TitleBar } from "./TitleBar";
import styles from "./Window.module.css";

type WindowProps = {
  label?: string;
  titleBarContent?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
};

export function Window({
  label,
  titleBarContent,
  className,
  bodyClassName,
  children,
}: WindowProps) {
  return (
    <div className={[styles.window, className].filter(Boolean).join(" ")}>
      <TitleBar label={label}>{titleBarContent}</TitleBar>
      <div className={bodyClassName ?? styles.body}>{children}</div>
    </div>
  );
}
