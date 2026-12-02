import styles from "./index.module.css";
import { useState } from "react";
import cx from "classnames";
import { MenuOpen } from "../icon/menu-open";
import { MenuClose } from "../icon/menu-close";

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  //   const open = () => setIsOpen(true);
  //   const close = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className={cx(styles.menu_nav, isOpen && styles.open)}>
        <ul>
          <li>
            <a href="/news">ニュース</a>
          </li>
          <li>
            <a href="/works">制作事例</a>
          </li>
          <li>
            <a href="/service">できること</a>
          </li>
          <li>
            <a href="/aboutme">運営者情報</a>
          </li>
          <li>
            <a href="/contact">お問い合わせ</a>
          </li>
        </ul>
      </nav>

      <button
        id="btn03"
        className={cx(styles.menu_button, isOpen && "active")}
        onClick={toggleMenu}
        aria-label="メニューを開閉"
      >
        <div>
          {isOpen ? (
            <MenuClose
              size={24}
              color="var(--color-gray)"
              className="text-white hover:text-red-500 transition-colors"
            />
          ) : (
            <MenuOpen
              size={24}
              color="var(--color-gray)"
              className="hover:text-red-500 transition-colors"
            />
          )}
        </div>
      </button>
    </>
  );
}
