import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { fadeEase } from '../lib/motion'

// A "Dev Facts" label about Nikki, styled as a parody of a food Nutrition Facts label.
// Every line is a real fact; the % column is played straight as a label joke, not a statistic.

type Row = {
  label: string
  value: string
  note: string
  sub?: string
  /** An indented "Includes …" line, like "Includes 10g Added Sugars" on a real label: part of the row above. */
  includes?: { label: string; value: string }
  href?: string
}

const ROWS: readonly Row[] = [
  {
    label: 'Custom web apps',
    value: '3 shipped',
    sub: 'RecipeLens · NutriGPT · Macro Calculator',
    includes: { label: 'AI features', value: '2 of 3' },
    note: 'All three are live. {Click} to see them below.',
    href: '#work',
  },
  {
    label: 'Webflow websites',
    value: 'Design + build',
    note: 'Sites you can update yourself, no developer needed.',
  },
  {
    label: 'Design to deploy',
    value: '100%',
    note: 'I plan, design, build and launch every project myself.',
  },
]

// {Hover} and {Click} become "Tap" on touch screens, which have no hover.
const DEFAULT_NOTE = '{Hover} a line to see what’s in it.'

function forDevice(text: string, canHover: boolean) {
  return text
    .replace('{Hover}', canHover ? 'Hover' : 'Tap')
    .replace('{Click}', canHover ? 'Click' : 'Tap')
}

const rowClass =
  'group/row block w-full border-t border-ink py-2 text-left transition-colors duration-150 hover:bg-accent focus-visible:bg-accent focus-visible:outline-none'

export function NutritionFactsCard() {
  const reduce = Boolean(useReducedMotion())
  // The line whose note is showing. It also gets the yellow fill, so a tap on a phone shows which line it was.
  const [active, setActive] = useState<string | null>(null)
  const [canHover] = useState(
    () => typeof window === 'undefined' || window.matchMedia('(hover: hover)').matches,
  )
  const activeRow = ROWS.find((r) => r.label === active)
  const note = forDevice(activeRow ? activeRow.note : DEFAULT_NOTE, canHover)
  // Watch a still wrapper, not the card itself: the card starts moved up off its spot.
  const ref = useRef<HTMLDivElement>(null)
  // On a desktop the label is on screen right away; on a phone it waits until it is scrolled into view.
  const inView = useInView(ref, { once: true, amount: 0.35 })

  // Below lg the label sits under the headline and shows up mid-scroll, where a big drop fights the
  // scroll. There it rises in like the rest of the page; the drop is kept for the side-by-side layout.
  const [stacked] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches,
  )

  // The small hint at the bottom was easy to miss, so the note line gets a yellow highlight that
  // stays, for the hint and for each line's note alike (yellow line above, yellow note below, so the
  // two read as a pair). It is drawn in only the first time; after that it is simply there.
  // Desktop: drawn when the mouse comes onto the label, so nothing moves beside the headline while
  // it is being read. Touch screens: drawn once the label has risen into view, which is after the
  // headline above it has been read anyway.
  const [hintLit, setHintLit] = useState(false)
  const hintDrawn = useRef(false)
  useEffect(() => {
    if (canHover || !inView) return
    const id = window.setTimeout(() => setHintLit(true), reduce ? 0 : 900)
    return () => window.clearTimeout(id)
  }, [canHover, inView, reduce])

  const initial = reduce
    ? false
    : stacked
      ? { y: 20, opacity: 0 }
      : { y: -280, rotate: -9, scale: 1.06, opacity: 0 }
  const shown = stacked ? { y: 0, opacity: 1 } : { y: 0, rotate: 0, scale: 1, opacity: 1 }
  const transition = reduce
    ? { duration: 0 }
    : stacked
      ? { duration: 0.48, ease: fadeEase }
      : {
          y: { type: 'spring' as const, stiffness: 520, damping: 24, mass: 1.1, delay: 0.45 },
          rotate: { type: 'spring' as const, stiffness: 420, damping: 30, delay: 0.45 },
          scale: { type: 'spring' as const, stiffness: 520, damping: 28, delay: 0.45 },
          opacity: { duration: 0.12, delay: 0.45 },
        }

  return (
    <div ref={ref}>
    <motion.section
      aria-labelledby="facts-heading"
      // Side by side: drops in tilted, pounds flat onto the page, ends straight. Stacked: rises in.
      initial={initial}
      animate={reduce || inView ? shown : undefined}
      transition={transition}
      className="mx-auto w-full max-w-[420px] origin-bottom border-[2px] border-ink bg-white px-4 pt-3 pb-4 font-sans text-ink lg:mx-0 lg:ml-auto"
      onMouseEnter={() => setHintLit(true)}
      onMouseLeave={() => setActive(null)}
    >
      <h2 id="facts-heading" className="text-[2.35rem] font-bold leading-none tracking-[-0.02em] sm:text-[2.6rem]">
        Dev Facts
      </h2>
      <div className="mt-1.5 border-b-[10px] border-ink pb-1.5 text-[0.95rem]">
        <p className="flex justify-between">
          <span>Serving size</span>
          <span className="font-bold">1 Nikki</span>
        </p>
        <p className="flex justify-between text-ink/80">
          <span>Packed in</span>
          <span>New York City</span>
        </p>
      </div>

      <div className="border-b-[5px] border-ink py-1">
        <p className="text-[0.75rem] font-bold">Amount per serving</p>
        <p className="flex items-baseline justify-between">
          <span className="text-[1.9rem] font-bold leading-tight">Developer</span>
          <span className="text-[1.9rem] font-bold leading-tight">100%</span>
        </p>
      </div>

      <p className="py-1 text-right text-[0.75rem] font-bold">% Daily Value*</p>

      <ul>
        {ROWS.map((row) => {
          const content = (
            <>
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-bold">{row.label}</span>
                <span className="shrink-0 font-bold">{row.value}</span>
              </span>
              {row.sub && (
                <span className="block pl-4 text-[0.8rem] text-ink/75 group-hover/row:text-ink">
                  {row.sub}
                </span>
              )}
              {row.includes && (
                <span className="mt-0.5 flex items-baseline justify-between gap-4 pl-4 text-[0.86rem]">
                  <span>
                    Includes <span className="font-bold">{row.includes.label}</span>
                  </span>
                  <span className="shrink-0 font-bold">{row.includes.value}</span>
                </span>
              )}
            </>
          )
          const show = () => setActive(row.label)
          const cls = row.label === active ? `${rowClass} bg-accent` : rowClass
          return (
            <li key={row.label} className="text-[0.92rem]">
              {row.href ? (
                <a href={row.href} className={cls} onMouseEnter={show} onFocus={show}>
                  {content}
                </a>
              ) : (
                <div className={cls} onMouseEnter={show} onClick={show}>
                  {content}
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="border-t-[10px] border-ink pt-2 text-[0.78rem] leading-snug">
        {/* room for two lines, so a longer note never makes the card grow on hover */}
        <p aria-live="polite" className="min-h-[2.75em]">
          {hintLit ? (
            <span className="relative inline-block px-1 py-px">
              <motion.span
                aria-hidden
                className="absolute inset-0 bg-accent"
                initial={reduce || hintDrawn.current ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: fadeEase }}
                onAnimationComplete={() => {
                  hintDrawn.current = true
                }}
                style={{ originX: 0 }}
              />
              <span className="relative">{note}</span>
            </span>
          ) : (
            note
          )}
        </p>
        <p className="mt-1.5 text-ink/70">*Daily Values may vary depending on your project needs.</p>
      </div>
    </motion.section>
    </div>
  )
}
