import Image from "next/image";
import styles from "./Site.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Image
        src="/fourandsun-horizontal-logo.png"
        alt="fourandsun"
        width={2120}
        height={774}
        className={styles.footerLogo}
      />
      <span>© 2026 fourandsun</span>
      <span>178-30-01726</span>
    </footer>
  );
}
