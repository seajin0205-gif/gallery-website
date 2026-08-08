"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: 0.05 + i * 0.08 },
  }),
};

const designLens = [
  "Visual Identity",
  "User Experience",
  "Motion Design",
] as const;

const engineeringLens = [
  "Performance",
  "Rendering",
  "Architecture",
] as const;

const learnings = [
  {
    title: "Canvas Optimization",
    detail:
      "안정적인 60fps 공간 경험을 위해 Canvas와 3D 그래픽 렌더링을 최적화했습니다.",
    featured: true,
  },
  {
    title: "Micro Interaction",
    detail:
      "장식이 아닌 의도된 움직임이 되도록, UX 중심의 마이크로 인터랙션을 다듬었습니다.",
  },
  {
    title: "Design System",
    detail:
      "파운데이션부터 페이지 뷰까지 시각 언어가 일관되도록 토큰 기반 테마를 설계했습니다.",
  },
  {
    title: "Front-end Development",
    detail:
      "고해상도 디자인 의도를 견고한 React 아키텍처로 옮기는 구조적 사고를 쌓았습니다.",
  },
] as const;

export function Retrospective() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <section className="relative overflow-hidden bg-[var(--cs-section)] text-[var(--cs-ink)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1920px]"
      >
        <div className="case-study-grid absolute inset-y-0 right-0 left-0 opacity-[0.35]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1920px] grid-cols-4 gap-x-5 px-6 py-20 md:grid-cols-8 md:gap-x-6 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-x-6 lg:px-14 lg:py-32 xl:px-20">
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={0}
        >
          <p className="font-sans text-[13px] tracking-[0.08em] text-[var(--cs-muted)]">
            06.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[var(--cs-muted)] uppercase">
            Retrospective &amp; Impact
          </p>
          <motion.div
            className="mt-4 h-px origin-left bg-[var(--cs-line-strong)]"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9, ease }}
            style={{ width: 48 }}
          />
          <motion.h2
            className="mt-8 max-w-[22ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
          >
            Where visual intuition meets structural thinking
          </motion.h2>
        </motion.header>

        {/* Dual perspective */}
        <motion.div
          className="col-span-4 mt-14 md:col-span-8 lg:col-span-10 lg:col-start-2 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          custom={2}
        >
          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-5">
            {/* Design */}
            <div className="flex flex-col border border-[var(--cs-line)] bg-[var(--cs-surface)] px-6 py-7 md:px-8 md:py-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex h-8 w-8 items-center justify-center border border-[var(--cs-accent)]/40 text-[var(--cs-accent)]"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle
                      cx="8"
                      cy="8"
                      r="5.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <circle cx="8" cy="8" r="2" fill="currentColor" />
                  </svg>
                </span>
                <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
                  Design Perspective
                </p>
              </div>
              <ul className="mt-8 flex flex-1 flex-col justify-center divide-y divide-[var(--cs-line)]">
                {designLens.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="font-sans text-[11px] tracking-[0.14em] text-[var(--cs-muted)] tabular-nums">
                      0{i + 1}
                    </span>
                    <p className="font-display text-[1.25rem] tracking-[-0.01em] md:text-[1.4rem]">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bridge */}
            <div className="flex flex-col items-center justify-center gap-4 py-2 lg:px-2 lg:py-0">
              <motion.div
                aria-hidden
                className="hidden h-10 w-px bg-[var(--cs-line-strong)] lg:block"
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: [0.35, 0.9, 0.35], scaleY: [0.85, 1, 0.85] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="border border-[var(--cs-accent)] bg-[var(--cs-accent)] px-6 py-4 text-center">
                <p className="font-sans text-[9px] tracking-[0.22em] text-[var(--cs-bg)]/55 uppercase">
                  Bridge
                </p>
                <p className="mt-1.5 font-display text-base tracking-[-0.01em] text-[var(--cs-bg)] md:text-lg">
                  Design Engineering
                </p>
              </div>
              <div
                aria-hidden
                className="h-10 w-px bg-[var(--cs-line-strong)] lg:block"
              />
            </div>

            {/* Engineering */}
            <div className="flex flex-col border border-[var(--cs-line)] bg-[var(--cs-surface)] px-6 py-7 md:px-8 md:py-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex h-8 w-8 items-center justify-center border border-[var(--cs-accent)]/40 text-[var(--cs-accent)]"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect
                      x="2.5"
                      y="2.5"
                      width="11"
                      height="11"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M5.5 8h5M8 5.5v5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
                  Engineering Perspective
                </p>
              </div>
              <ul className="mt-8 flex flex-1 flex-col justify-center divide-y divide-[var(--cs-line)]">
                {engineeringLens.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="font-sans text-[11px] tracking-[0.14em] text-[var(--cs-muted)] tabular-nums">
                      0{i + 1}
                    </span>
                    <p className="font-display text-[1.25rem] tracking-[-0.01em] md:text-[1.4rem]">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-[48ch] text-center font-sans text-[16px] leading-relaxed text-[var(--cs-muted)]">
            디자인과 개발 사이의 간극을 메웠습니다. 디자이너의 시각적 직관과
            프론트엔드 엔지니어의 구조적 사고를 연결했습니다.
          </p>
        </motion.div>

        {/* Key Learnings */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-10 lg:col-start-2 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={3}
        >
          <div className="flex items-end justify-between gap-4 border-b border-[var(--cs-line)] pb-4">
            <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
              Key Learnings
            </p>
            <p className="hidden font-sans text-[11px] tracking-[0.08em] text-[var(--cs-muted)] sm:block">
              04 insights
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {learnings.map((item, i) => {
              const featured = "featured" in item && item.featured;
              return (
              <motion.article
                key={item.title}
                className={`group relative flex flex-col bg-[var(--cs-surface)] px-5 py-6 md:px-5 md:py-7 ${
                  featured
                    ? "border-2 border-[var(--cs-line-strong)]"
                    : "border border-[var(--cs-line)]"
                }`}
                variants={fadeUp}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true }}
                custom={4 + i}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left bg-[var(--cs-accent)] transition-transform duration-500 group-hover:scale-x-100"
                  style={{ transform: featured ? "scaleX(1)" : "scaleX(0.28)" }}
                />
                <div className="flex items-center justify-between gap-2">
                  <p className="font-sans text-[10px] tracking-[0.2em] text-[var(--cs-accent)] uppercase">
                    0{i + 1}
                  </p>
                  {featured ? (
                    <p className="font-sans text-[9px] tracking-[0.18em] text-[var(--cs-accent)] uppercase">
                      Highlight
                    </p>
                  ) : null}
                </div>
                <h3 className="mt-4 font-display text-[1.15rem] leading-snug tracking-[-0.01em] md:text-[1.25rem]">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
                  {item.detail}
                </p>
              </motion.article>
              );
            })}
          </div>
        </motion.div>

        {/* Final Takeaway — centered */}
        <motion.div
          className="col-span-4 mt-20 flex flex-col items-center border-t border-[var(--cs-line)] pt-16 text-center md:col-span-8 lg:col-span-10 lg:col-start-2 lg:mt-24 lg:pt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={8}
        >
          <p className="font-sans text-[10px] tracking-[0.28em] text-[var(--cs-accent)] uppercase">
            Final Takeaway
          </p>
          <div
            aria-hidden
            className="mt-3 h-px w-10 bg-[var(--cs-accent)]"
          />
          <blockquote className="mt-5 font-display text-[clamp(1.4rem,2.6vw,2.35rem)] leading-[1.3] font-medium tracking-[-0.02em] text-[var(--cs-ink)]">
            <span className="block sm:whitespace-nowrap">
              “I bridge visual design and engineering to transform
            </span>
            <span className="block sm:whitespace-nowrap">
              creative ideas into production-ready digital experiences.”
            </span>
          </blockquote>
          <p className="mt-6 font-sans text-[15px] leading-relaxed text-[var(--cs-muted)] md:text-[16px]">
            <span className="block sm:whitespace-nowrap">
              Canvas·3D 렌더링 최적화와 UX 중심 마이크로 인터랙션을 구현하며,
            </span>
            <span className="block sm:whitespace-nowrap">
              디자인 의도가 프로덕션 코드에서도 일관되게 유지되도록 설계하는 방법을
              익혔습니다.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
