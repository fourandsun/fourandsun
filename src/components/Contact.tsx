"use client";

import { motion } from "motion/react";
import { projects } from "@/data/projects";
import styles from "./Site.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.credits}>
      <div className={styles.creditsMarquee} aria-hidden="true"><span>FOURANDSUN PRESENTS · MADE WITH LOVE · FOURANDSUN PRESENTS · MADE WITH LOVE · </span><span>FOURANDSUN PRESENTS · MADE WITH LOVE · FOURANDSUN PRESENTS · MADE WITH LOVE · </span></div>
      <div className={styles.creditsInner}>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className={styles.sectionEyebrow}>END CREDITS</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>Made of things<br />we truly love.</motion.h2>
        <div className={styles.creditList}>
          {projects.map((project, index) => (
            <motion.div key={project.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className={styles.creditRow}>
              <span>PROJECT {project.number}</span>
              <strong>{project.name.toUpperCase()}</strong>
              <span className={styles.creditLine}>{project.creditLine}</span>
              <time dateTime={project.releaseDate}>{project.releaseDate.replaceAll("-", ".")}</time>
            </motion.div>
          ))}
        </div>
        <div className={styles.creditsFinale}><p>NEXT SCENE?</p><a href="mailto:hello@fourandsun.com">hello@fourandsun.com</a><span>즐거운 연결과 오래 남는 감각을 함께 만들어요.</span></div>
      </div>
    </section>
  );
}
