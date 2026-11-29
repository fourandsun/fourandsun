"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import brandSymbol from "../../assets/fourandsun-symbol.png";
import styles from "./Site.module.css";

const navLinks = [{ label: "MOOD", id: "about" }, { label: "WORKS", id: "works" }, { label: "CONTACT", id: "contact" }];

export default function Navbar() {
  const { activeId, scrollTo } = useActiveSection();
  return (
    <motion.header initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className={styles.navbar}>
      <button type="button" onClick={() => scrollTo("hero")} className={styles.wordmark}>
        <Image src={brandSymbol} alt="" className={styles.navLogoMark} priority />
        <span>fourandsun</span>
      </button>
      <nav aria-label="주요 메뉴" className={styles.navLinks}>
        {navLinks.map((link) => (
          <button key={link.id} type="button" onClick={() => scrollTo(link.id)} aria-current={activeId === link.id ? "page" : undefined}>
            {link.label}{activeId === link.id && <motion.span layoutId="nav-active" />}
          </button>
        ))}
      </nav>
      <span className={styles.navEdition}>ED. 001</span>
    </motion.header>
  );
}
