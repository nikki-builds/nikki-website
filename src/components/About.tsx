import { motion, useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { fadeEase, fadeUp, inViewOnce, staggerContainer } from '../lib/motion'
import { OffTheClock } from './OffTheClock'

const aboutReveal = staggerContainer(0.12, 0.04)

export function About() {
  const reduce = Boolean(useReducedMotion())
  // On desktop the photo is as tall as the heading beside it (and square), so the two sit side by
  // side as one row. Measured, so it stays right whatever the font and screen width.
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [headingHeight, setHeadingHeight] = useState<number | null>(null)
  useLayoutEffect(() => {
    const el = headingRef.current
    if (!el) return
    const update = () => setHeadingHeight(Math.round(el.getBoundingClientRect().height))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <section id="about" className="bg-cream text-ink" aria-labelledby="about-heading">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-20 lg:py-28">
        <div>
          <motion.div
            variants={aboutReveal}
            initial={reduce ? 'show' : 'hidden'}
            whileInView="show"
            viewport={inViewOnce}
            // Desktop: heading and text on the left, the photo beside the heading on the right,
            // the same height as the heading.
            className="lg:grid lg:grid-cols-[minmax(0,1fr)_var(--heading-h,320px)] lg:items-start lg:gap-x-16"
            style={
              headingHeight ? ({ '--heading-h': `${headingHeight}px` } as CSSProperties) : undefined
            }
          >
            <div>
            <motion.h2
              ref={headingRef}
              id="about-heading"
              variants={fadeUp}
              className="font-display text-[clamp(2.4rem,5vw,64px)] !leading-[1.15] !tracking-[-0.02em]"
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
              </span>
              {/* On phones and in the narrower desktop column, "&" starts the next line instead of hanging. */}
              <br className="md:hidden lg:inline" />{' '}
              &amp; designer{' '}
              {/* From md up, break so the longer half sits underneath: a wider base looks steadier. */}
              <br className="hidden md:inline lg:hidden" />
              with a nutrition background.
            </motion.h2>

            {/* What I build comes first; the nutrition story is the shorter second paragraph. */}
            <motion.div variants={fadeUp} className="mt-10 max-w-[38rem] font-sans text-ink">
              <p className="text-[1.05rem] body-copy sm:text-[1.1rem]">
                I design and build custom web apps with React, Node and AI, and Webflow
                websites people can update on their own. I take every project from first
                sketch to launch myself.
              </p>
              <p className="mt-5 text-[1rem] body-copy text-ink/80">
                Before this, I studied nutrition at NYU. Later I worked with a private practice
                dietitian and posted articles to her website. The formatting kept breaking. The
                spacing was different on every post and the headings never lined up. It was hard
                to fix even for me, and I knew most people wouldn&apos;t know where to start.
                That&apos;s a big reason I build sites people can run without me.
              </p>
            </motion.div>
            </div>

            <motion.div variants={fadeUp} className="mt-14 lg:mt-[calc(var(--heading-h,0px)+2.5rem)]">
              <OffTheClock label="Off the clock" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
