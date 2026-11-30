import { motion, useReducedMotion } from 'framer-motion'
import { fadeEase, fadeUp, inViewOnce, staggerContainer } from '../lib/motion'
import { FunFacts } from './FunFacts'

const aboutReveal = staggerContainer(0.12, 0.04)

export function About() {
  const reduce = Boolean(useReducedMotion())

  return (
    <section id="about" className="bg-cream text-ink" aria-labelledby="about-heading">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-20 lg:py-28">
        <div>
          <motion.div
            variants={aboutReveal}
            initial={reduce ? 'show' : 'hidden'}
            whileInView="show"
            viewport={inViewOnce}
          >
            <motion.h2
              id="about-heading"
              variants={fadeUp}
              className="font-display text-[clamp(2.6rem,7vw,5.6rem)] !leading-[1.18] !tracking-[0.02em]"
            >
              <span className="relative inline-block whitespace-nowrap px-[0.12em] py-[0.12em] text-ink">
                <motion.span
                  aria-hidden
                  className="absolute inset-0 bg-accent"
                  initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={inViewOnce}
                  transition={{ duration: 0.75, ease: fadeEase, delay: 0.95 }}
                  style={{ originX: 0, originY: 0.5 }}
                />
                <span className="relative">Web developer</span>
              </span>{' '}
              &amp; designer with a nutrition background.
            </motion.h2>

            {/* What I build comes first; the nutrition story is the shorter second paragraph. */}
            <motion.div variants={fadeUp} className="mt-10 max-w-[38rem] font-sans text-ink">
              <p className="text-[1.05rem] body-copy sm:text-[1.1rem]">
                I design and build websites and web apps: Webflow sites people can update
                themselves, and custom tools built with React, Node and AI. I take every
                project from first sketch to launch on my own.
              </p>
              <p className="mt-5 text-[1rem] body-copy text-ink/80">
                Before this, I studied nutrition. During my time with a private practice
                dietitian, a broken website and clients&apos; scattered notes showed me how
                much the right tool matters. That&apos;s still how I work: start with the
                person, then build what they actually need.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-14 border-t border-ink/15 pt-8">
              <FunFacts />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
