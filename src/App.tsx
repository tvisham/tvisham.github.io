import type { CSSProperties } from "react";
import { About } from "./components/About";
import { Awards } from "./components/Awards";
import { Contact } from "./components/Contact";
import { Currently } from "./components/Currently";
import { Extracurriculars } from "./components/Extracurriculars";
import { Hero } from "./components/Hero";
import { Internships } from "./components/Internships";
import { OnRepeat } from "./components/OnRepeat";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { asset } from "./lib/assets";
import styles from "./App.module.css";

const skyImage = asset("sky.jpg");
const desktopStyle = skyImage
  ? ({ "--sky-image": `url(${skyImage})` } as CSSProperties)
  : undefined;

export function App() {
  return (
    <div className={styles.desktop} style={desktopStyle}>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <div className={styles.container}>
        <Hero />
        <main id="main" className={styles.main}>
          <About />
          <div className={styles.widgets}>
            <OnRepeat />
            <Currently />
          </div>
          <Internships />
          <Extracurriculars />
          <Projects />
          <Skills />
          <Awards />
          <Contact />
        </main>
        <footer className={styles.footer}>
          <p>© {new Date().getFullYear()} Tvisha Mishra</p>
        </footer>
      </div>
    </div>
  );
}
