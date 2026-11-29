"use client";

import { motion } from "motion/react";
import { useActiveSection } from "@/context/ActiveSectionContext";

export default function FloatingScrollDown() {
  const { activeId, scrollTo } = useActiveSection();
  const isHero = activeId === "hero";

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: isHero ? 1 : 0, y: isHero ? 0 : 10 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => scrollTo("about")}
      className={`fixed bottom-16 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 group sm:bottom-10 ${
        isHero ? "" : "pointer-events-none"
      }`}
      aria-hidden={!isHero}
      aria-label="다음으로"
      tabIndex={isHero ? 0 : -1}
    >
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-black/20 text-white shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:border-amber-300 group-hover:bg-amber-300/15"
      >
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          width="16"
          height="16"
          viewBox="0 0 14 14"
          fill="none"
          className="text-white transition-colors duration-300 group-hover:text-amber-300"
        >
          <path
            d="M7 2v10M3 8l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.div>
    </motion.button>
  );
}
