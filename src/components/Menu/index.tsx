import styles from "./index.module.css";
import { useState } from "react";
import cx from "classnames";
import { MenuOpen } from "../icon/menu-open";
import { MenuClose } from "../icon/menu-close";

type Props = {
  /** 表示中の言語に合わせた文言と URL（Header で用意する） */
  links: { label: string; href: string }[];
  toggleLabel: string;
};

export default function Menu({ links, toggleLabel }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className={cx(styles.menu_nav, isOpen && styles.open)}>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        id="btn03"
        className={cx(styles.menu_button, isOpen && "active")}
        onClick={toggleMenu}
        aria-label={toggleLabel}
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
