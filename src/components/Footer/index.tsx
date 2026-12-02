import styles from "./index.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer + " pt-[100px]!"}>
      <div className={`inner ${styles.footer_content}`}>
        <div className="flex flex-col justify-between mt-24 ">
          <a href="/" aria-label="Go to top page">
            <h1 className={`${styles.footer_title} text-[72px] leading-none font-barlow`}>
              Visionary
              <br />
              Mate
            </h1>
          </a>
          <ul className={`text-end ${styles.footer_list} font-barlow`}>
            <li>
              <p>Shaping your Vision.</p>
            </li>
            <li>
              <p>Your visionary partner in digital creation.</p>
            </li>
          </ul>
        </div>

        <p className={styles.footer_text}>
          © 2025 Visionary Mate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
