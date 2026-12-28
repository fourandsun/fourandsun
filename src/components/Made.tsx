"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects } from "@/data/projects";
import styles from "./Site.module.css";

export default function Made() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [peekProject, setPeekProject] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const peekedProjects = useRef(new Set<number>());
  const peekTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (peekTimer.current) clearTimeout(peekTimer.current);
  }, []);

  const showPreviewPeek = (index: number) => {
    if (reduceMotion || peekedProjects.current.has(index)) return;
    peekedProjects.current.add(index);
    if (peekTimer.current) clearTimeout(peekTimer.current);
    setPeekProject(index);
    peekTimer.current = setTimeout(() => setPeekProject(null), 520);
  };

  return (
    <section id="works" className={styles.works}>
      <header className={styles.worksIntro}>
        <p className={styles.sectionEyebrow}>SELECTED WORKS · 2026</p>
        <h2>Things we made.<br />Feelings that move.</h2>
        <p>각기 다른 쓸모, 같은 온도.</p>
      </header>

      <div className={styles.projectStack}>
        {projects.map((project, index) => (
          <article key={project.name} className={styles.projectTrack} style={{ "--stack-index": index } as CSSProperties}>
            <motion.div
              className={styles.project}
              style={{ "--project-bg": project.bg, "--project-ink": project.ink, "--project-glow": project.glow } as CSSProperties}
              initial={{ opacity: 0.7, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ amount: 0.35 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div aria-hidden="true" className={styles.projectNoise} />
              <div className={styles.projectCopy}>
                <div className={styles.projectMeta}><span>PROJECT {project.number}</span><span>{project.category}</span></div>
                <div>
                  <div className={styles.projectNameRow}>
                    <Image src={project.icon} alt="" width={72} height={72} className={styles.projectIcon} />
                    <div><h3>{project.name}</h3><span>{project.korean}</span></div>
                  </div>
                  <p className={styles.projectStatement}>{project.statement.split("\n").map((line) => <span key={line}>{line}</span>)}</p>
                  <p className={styles.projectDescription}>{project.description}</p>
                </div>
                <div className={styles.storeLinks} role="group" aria-label={`${project.korean} 이용 링크`}>
                  {project.websiteUrl && (
                    <a href={project.websiteUrl} target="_blank" rel="noreferrer" className={`${styles.storeBadge} ${styles.webLink}`}>
                      웹에서 시작하기 <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.appStoreUrl && project.googlePlayUrl ? (
                    <div className={styles.appBadges}>
                      <a href={project.appStoreUrl} target="_blank" rel="noreferrer" className={`${styles.storeBadge} ${styles.storeBadgeApple}`}>
                        <Image src="/badges/app-store-ko.svg" alt="App Store에서 다운로드" width={250} height={83} />
                      </a>
                      <a href={project.googlePlayUrl} target="_blank" rel="noreferrer" className={`${styles.storeBadge} ${styles.storeBadgeGoogle}`}>
                        <Image src="/badges/google-play-ko.png" alt="Google Play에서 다운로드" width={646} height={250} />
                      </a>
                    </div>
                  ) : (
                    <span className={styles.comingSoon}>앱 출시 예정</span>
                  )}
                </div>
              </div>

              <button
                type="button"
                className={`${styles.productStage} ${expandedProject === index ? styles.productStageExpanded : ""} ${peekProject === index ? styles.productStagePeek : ""}`}
                aria-expanded={expandedProject === index}
                aria-label={`${project.korean} 화면 펼쳐보기`}
                onClick={() => setExpandedProject((current) => current === index ? null : index)}
              >
                <div aria-hidden="true" className={styles.stageGlow} />
                <motion.div
                  className={styles.phoneDeck}
                  initial={{ x: 60, y: 50, opacity: 0.6 }}
                  whileInView={{ x: 0, y: 0, opacity: 1 }}
                  viewport={{ amount: 0.45 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  onViewportEnter={() => showPreviewPeek(index)}
                >
                  {project.screens.map((screen, screenIndex) => (
                    <div
                      key={screen}
                      className={`${styles.phone} ${styles[`phone${screenIndex + 1}`]}`}
                    >
                      <span aria-hidden="true" className={styles.deviceButtonLeft} />
                      <span aria-hidden="true" className={styles.deviceButtonRight} />
                      <span aria-hidden="true" className={styles.dynamicIsland} />
                      <div className={styles.phoneScreen}>
                        <Image
                          src={screen}
                          alt={`${project.korean} 화면 ${screenIndex + 1}`}
                          fill
                          sizes="(max-width: 768px) 34vw, 18vw"
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
                <span
                  className={`${styles.stageWord} ${styles[`stageWord${project.wordScale}`]}`}
                  aria-hidden="true"
                >
                  {project.name}
                </span>
              </button>
            </motion.div>
          </article>
        ))}
      </div>
    </section>
  );
}
