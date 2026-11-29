"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import styles from "./Site.module.css";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const titleY = useTransform(scrollYProgress, [0, 0.8], [0, reduceMotion ? 0 : -150]);
  const titleScale = useTransform(scrollYProgress, [0, 0.65], [1, reduceMotion ? 1 : 0.82]);
  const rawOrbY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 430]);
  const rawOrbScale = useTransform(scrollYProgress, [0, 0.64, 0.8, 1], [1, 1, 1.3, reduceMotion ? 1 : 4.2]);
  const rawOrbOpacity = useTransform(scrollYProgress, [0, 0.84, 0.96, 1], [1, 1, 0.28, 0]);
  const spring = { stiffness: 40, damping: 20, mass: 1.5 };
  const orbY = useSpring(rawOrbY, spring);
  const orbScale = useSpring(rawOrbScale, spring);
  const orbOpacity = useSpring(rawOrbOpacity, { stiffness: 48, damping: 22, mass: 1.4 });
  const fade = useTransform(scrollYProgress, [0, 0.5, 0.82, 1], [1, 1, 0, 0]);
  const marqueeOpacity = useTransform(scrollYProgress, [0, 0.66, 0.81], [1, 1, 0]);
  const marqueeY = useTransform(scrollYProgress, [0, 0.66, 0.81], [0, 0, 58]);
  const marqueeScaleY = useTransform(scrollYProgress, [0, 0.7, 0.81], [1, 1, 0.08]);
  const burstProgress = useMotionValue(0);
  const burstVisibility = useMotionValue(0);
  const burstX = useMotionValue(0);
  const burstY = useMotionValue(0);
  const burstDiameter = useMotionValue(0);
  const burstCoverScale = useMotionValue(1);
  const burstSurfaceScale = useTransform(() => 1 + burstProgress.get() * (burstCoverScale.get() - 1));
  const burstBackdropOpacity = useTransform(burstProgress, [0, 0.72, 0.9, 1], [0, 0, 1, 1]);
  const portalCopyOpacity = useTransform(burstProgress, [0, 0.42, 0.68, 1], [0, 0, 1, 1]);
  const portalCopyY = useTransform(burstProgress, [0, 0.42, 1], [30, 30, 0]);
  const visibleOrbOpacity = useTransform(() => orbOpacity.get() * (1 - burstVisibility.get()));
  const orbElementRef = useRef<HTMLDivElement>(null);
  const burstRunning = useRef(false);
  const burstCompleted = useRef(false);
  const burstExitRequested = useRef(false);
  const burstExiting = useRef(false);
  const burstGeneration = useRef(0);
  const burstAnimation = useRef<{ stop: () => void } | null>(null);
  const visibilityAnimation = useRef<{ stop: () => void } | null>(null);
  const scrollLockCleanup = useRef<(() => void) | null>(null);
  const scrollUnlockTimer = useRef<number | null>(null);
  const scrollReleaseReady = useRef(false);
  const nextSceneY = useRef(0);
  const scrollBehaviorBeforeLock = useRef<string | null>(null);

  const setBurstActive = (active: boolean) => {
    if (active) {
      document.documentElement.dataset.heroBurstActive = "true";
      return;
    }

    delete document.documentElement.dataset.heroBurstActive;
  };

  const unlockScroll = () => {
    if (scrollUnlockTimer.current !== null) {
      window.clearTimeout(scrollUnlockTimer.current);
      scrollUnlockTimer.current = null;
    }
    scrollReleaseReady.current = false;
    scrollLockCleanup.current?.();
    scrollLockCleanup.current = null;
    if (scrollBehaviorBeforeLock.current !== null) {
      document.documentElement.style.scrollBehavior = scrollBehaviorBeforeLock.current;
      scrollBehaviorBeforeLock.current = null;
    }
  };

  const scheduleScrollUnlock = () => {
    if (!scrollReleaseReady.current) return;

    if (scrollUnlockTimer.current !== null) {
      window.clearTimeout(scrollUnlockTimer.current);
    }
    scrollUnlockTimer.current = window.setTimeout(unlockScroll, 180);
  };

  const lockAtNextScene = () => {
    if (scrollLockCleanup.current || !sectionRef.current) return;

    nextSceneY.current = sectionRef.current.offsetTop + sectionRef.current.offsetHeight;
    scrollReleaseReady.current = false;
    scrollBehaviorBeforeLock.current = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    const preventScroll = (event: Event) => {
      event.preventDefault();
      scheduleScrollUnlock();
    };
    const preventScrollKeys = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        event.preventDefault();
        scheduleScrollUnlock();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false, capture: true });
    window.addEventListener("touchmove", preventScroll, { passive: false, capture: true });
    window.addEventListener("keydown", preventScrollKeys, true);
    scrollLockCleanup.current = () => {
      window.removeEventListener("wheel", preventScroll, true);
      window.removeEventListener("touchmove", preventScroll, true);
      window.removeEventListener("keydown", preventScrollKeys, true);
    };
  };

  useEffect(() => () => {
    delete document.documentElement.dataset.heroBurstActive;
    scrollLockCleanup.current?.();
    scrollLockCleanup.current = null;
    if (scrollBehaviorBeforeLock.current !== null) {
      document.documentElement.style.scrollBehavior = scrollBehaviorBeforeLock.current;
      scrollBehaviorBeforeLock.current = null;
    }
  }, []);

  const exitBurst = () => {
    if (burstExiting.current || burstVisibility.get() === 0) return;
    burstExiting.current = true;
    window.scrollTo({ top: nextSceneY.current, left: 0, behavior: "auto" });
    setBurstActive(false);
    visibilityAnimation.current?.stop();
    const exitAnimation = animate(burstVisibility, 0, { duration: 0.12, ease: [0.4, 0, 0.2, 1] });
    visibilityAnimation.current = exitAnimation;
    void exitAnimation.then(() => {
      burstExiting.current = false;
      scrollReleaseReady.current = true;
      scheduleScrollUnlock();
    });
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduceMotion) return;

    if (latest < 0.55) {
      burstGeneration.current += 1;
      burstAnimation.current?.stop();
      visibilityAnimation.current?.stop();
      burstProgress.set(0);
      burstVisibility.set(0);
      burstRunning.current = false;
      burstCompleted.current = false;
      burstExitRequested.current = false;
      burstExiting.current = false;
      setBurstActive(false);
      unlockScroll();
      return;
    }

    if (latest >= 0.82 && !burstRunning.current && !burstCompleted.current) {
      const rect = orbElementRef.current?.getBoundingClientRect();
      if (!rect) return;

      const generation = burstGeneration.current + 1;
      burstGeneration.current = generation;
      burstRunning.current = true;
      burstExitRequested.current = latest >= 0.97;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const farthestX = Math.max(centerX, window.innerWidth - centerX);
      const farthestY = Math.max(centerY, window.innerHeight - centerY);
      const coverDiameter = Math.hypot(farthestX, farthestY) * 2.06;
      burstX.set(centerX);
      burstY.set(centerY);
      burstDiameter.set(rect.width);
      burstCoverScale.set(coverDiameter / rect.width);
      burstProgress.set(0);
      setBurstActive(true);
      lockAtNextScene();
      visibilityAnimation.current?.stop();
      burstVisibility.set(1);

      const progressAnimation = animate(burstProgress, 1, { duration: 0.72, ease: [0.65, 0, 0.35, 1] });
      burstAnimation.current = progressAnimation;
      void progressAnimation.then(() => {
        if (burstGeneration.current !== generation) return;
        burstRunning.current = false;
        burstCompleted.current = true;
        if (burstExitRequested.current) exitBurst();
      });
    }

    if (latest >= 0.97) {
      burstExitRequested.current = true;
      if (burstCompleted.current && !burstRunning.current) exitBurst();
    }
  });

  return (
    <section ref={sectionRef} id="hero" className={styles.hero}>
      <div className={styles.heroScene}>
        <motion.div aria-hidden="true" className={styles.heroOrbAnchor} style={{ y: orbY, scale: orbScale, opacity: visibleOrbOpacity }}>
          <motion.div
            ref={orbElementRef}
            className={styles.heroOrb}
            initial={reduceMotion ? false : { y: "68vh", scale: 0.78, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
        <div aria-hidden="true" className={styles.filmGrain} />
        <div aria-hidden="true" className={styles.heroGrid} />

        <motion.div className={styles.heroTitleWrap} style={{ y: titleY, scale: titleScale, opacity: fade }}>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className={styles.heroKicker}>
            CREATIVE CREW · SINCE 2026
          </motion.p>
          <h1 className={styles.heroTitle}>
            <motion.span initial={{ opacity: 0, y: 70, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.15, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
              MAKE WHAT
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 70, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.15, delay: 0.19, ease: [0.22, 1, 0.36, 1] }} className={styles.heroTitleAccent}>
              MOVES YOU
            </motion.span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.48 }} className={styles.heroBottom}>
            <p>좋아하는 마음을<br />쓸모 있는 장면으로.</p>
            <span>FOURANDSUN<br />PRODUCT FILM 001</span>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.heroMarqueeViewport}
          aria-hidden="true"
          style={{ opacity: marqueeOpacity, y: marqueeY, scaleY: marqueeScaleY }}
        >
          <div className={styles.heroMarquee}>
            <div>LOVE · SUNLIGHT · PLAY · MEMORY · LOVE · SUNLIGHT · PLAY · MEMORY · LOVE · SUNLIGHT · PLAY · MEMORY ·&nbsp;</div>
            <div>LOVE · SUNLIGHT · PLAY · MEMORY · LOVE · SUNLIGHT · PLAY · MEMORY · LOVE · SUNLIGHT · PLAY · MEMORY ·&nbsp;</div>
          </div>
        </motion.div>
      </div>
      <motion.div aria-hidden="true" className={styles.heroBurstLayer} style={{ opacity: burstVisibility }}>
        <motion.div
          className={styles.heroBurstSurface}
          style={{ left: burstX, top: burstY, width: burstDiameter, height: burstDiameter, scale: burstSurfaceScale }}
        />
        <motion.div className={styles.heroBurstBackdrop} style={{ opacity: burstBackdropOpacity }} />
        <motion.div className={styles.heroPortalCopy} style={{ opacity: portalCopyOpacity, y: portalCopyY }}>
          <span>FEELING</span>
          <strong>TAKES FORM.</strong>
          <small>FOURANDSUN · CREATIVE CREW<br />WHAT MOVES US, MADE REAL.</small>
        </motion.div>
      </motion.div>
    </section>
  );
}
