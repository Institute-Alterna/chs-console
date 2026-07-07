import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.shell}>
      <section className={styles.intro} aria-labelledby="page-title">
        <p className={styles.eyebrow}>CHS Console</p>
        <h1 id="page-title">Chapter management starts here.</h1>
        <p>
          A Next.js foundation for the Computing Honour Society management
          platform.
        </p>
      </section>
    </main>
  );
}
