"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { slowMoSpring, wordChild, wordContainer } from "@/lib/motion";
import styles from "./Hero.module.css";

interface WordRevealProps {
  /** Words wrapped in `*asterisks*` render as italic accent emphasis. */
  text: string;
}

/**
 * Staggered word-pull-up reveal: each word rises from below and un-blurs
 * on the slow-mo spring, cascading left-to-right at load.
 */
function WordReveal({ text }: WordRevealProps) {
  const words = text.split(" ");

  return (
    <motion.span
      variants={wordContainer}
      initial="hidden"
      animate="visible"
      style={{ display: "inline" }}
    >
      {words.map((word, i) => {
        const isEm = word.startsWith("*") && word.endsWith("*");
        const clean = isEm ? word.slice(1, -1) : word;
        return (
          <Fragment key={i}>
            {/* Transition lives in the variant: spring for y/opacity,
                tween for filter (springs overshoot into invalid blur). */}
            <motion.span className={styles.word} variants={wordChild}>
              {isEm ? <em>{clean}</em> : clean}
            </motion.span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </motion.span>
  );
}

/** Full-viewport opening statement with the signature word reveal. */
export function Hero() {
  return (
    <section className={styles.hero} id="top">
      <h1 className={styles.h1}>
        <WordReveal text="I make slow systems *fast* without breaking things." />
      </h1>
      <motion.p
        className={styles.sub}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...slowMoSpring, delay: 0.6 }}
      >
        Hello, I&apos;m Tuan — a Senior Backend Engineer with 4+ years building
        high-availability systems for government, healthcare, and e-commerce. I
        work mostly in Node.js (NestJS) and .NET 8 on AWS, and I once cut API
        latency by 75%. AWS Certified Solutions Architect.
      </motion.p>
      <motion.div
        className={styles.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        Scroll ↓
      </motion.div>
    </section>
  );
}
