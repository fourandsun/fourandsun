"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState, type CSSProperties } from "react";
import styles from "./About.module.css";

const keywords = [
  { label: "LOVE", color: "#ff6f91", ink: "#68152a", note: "마음을 움직이는 것", mark: "♥" },
  { label: "SUNLIGHT", color: "#ffd84d", ink: "#443600", note: "기분 좋은 온도", mark: "☀" },
  { label: "PLAY", color: "#55d6be", ink: "#083d35", note: "엉뚱하게 시도하는 힘", mark: "✦" },
  { label: "MEMORY", color: "#a58cff", ink: "#2d176d", note: "오래 남는 감각", mark: "✿" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const activeKeyword = activeIndex === null ? null : keywords[activeIndex];
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const markOpacity = useTransform(scrollYProgress, [0.17, 0.25, 0.4], [0, 1, 1]);
  const markY = useTransform(scrollYProgress, [0.17, 0.3], [72, 0]);

  return (
    <section ref={sectionRef} id="about" className={styles.moodSection}>
      <motion.div
        className={styles.brandReveal}
        style={{ opacity: markOpacity, y: reduceMotion ? 0 : markY }}
      >
        <div className={styles.brandStatement}>
          <span>FEELING</span>
          <strong>TAKES FORM.</strong>
        </div>
        <p className={styles.brandNote}>FOURANDSUN · CREATIVE CREW<br />WHAT MOVES US, MADE REAL.</p>
      </motion.div>

      <div className={styles.moodIntro}>
        <p>OUR EMOTIONAL OPERATING SYSTEM</p>
        <h2>Built with feeling.<br />Shipped with precision.</h2>
        <span>우리가 만드는 모든 장면은 네 가지 마음에서 시작합니다.</span>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1.1, ease }}
        className={styles.poster}
        onPointerLeave={() => setActiveIndex(null)}
        style={
          {
            "--active-color": activeKeyword?.color ?? "#fffaf4",
            "--active-ink": activeKeyword?.ink ?? "#0f172a",
          } as CSSProperties
        }
      >
        <motion.div
          aria-hidden="true"
          className={styles.colorField}
          animate={{
            opacity: activeKeyword ? 1 : 0,
            scale: activeKeyword && !reduceMotion ? 1 : 0.72,
            rotate: activeIndex === null ? 0 : activeIndex % 2 === 0 ? -3 : 3,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease }}
        />

        <div className={styles.posterHeader}>
          <p>THE THINGS<br />THAT KEEP US MOVING</p>
          <span aria-hidden="true">4&amp;sun / VALUES</span>
        </div>

        <div className={styles.keywordList}>
          {keywords.map((keyword, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.button
                key={keyword.label}
                type="button"
                aria-pressed={isActive}
                aria-label={`${keyword.label}, ${keyword.note}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: 0.08 + index * 0.09, ease }}
                onPointerEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`${styles.keyword} ${styles[`keyword${index + 1}`]} ${
                  isActive ? styles.active : ""
                }`}
                style={
                  {
                    "--keyword-color": keyword.color,
                    "--keyword-ink": keyword.ink,
                  } as CSSProperties
                }
              >
                <span className={styles.keywordMark} aria-hidden="true">{keyword.mark}</span>
                <span className={styles.keywordText}>{keyword.label}</span>
                <span className={styles.keywordNumber} aria-hidden="true">0{index + 1}</span>
              </motion.button>
            );
          })}
        </div>

        <div className={styles.posterFooter}>
          <div className={styles.caption} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeKeyword?.label ?? "default"}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.24 }}
              >
                {activeKeyword?.note ?? "우리가 사랑하는 것들로 만듭니다"}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <span className={styles.sticker} aria-hidden="true">MADE<br />OF LOVE</span>
      </motion.div>
    </section>
  );
}
