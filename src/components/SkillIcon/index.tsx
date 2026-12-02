import styles from "./index.module.css";

type SkillIconProps = {
  src: string;
  alt: string;
  width?: number;
};

export default function SkillIcon({ src, alt, width = 50 }: SkillIconProps) {
  return (
    <span className={styles.icon}>
      <img
        src={src}
        alt={alt}
        width={width}
        loading="lazy"
        decoding="async"
        style={{ height: "auto" }}
      />
    </span>
  );
}
