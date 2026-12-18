import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { OFF_THE_CLOCK } from '../content'

// Photos flip by like a GIF (a hard cut, no fade). No frame and no captions: the photos say it.
// Real <img>s instead of a .gif: a GIF squeezes photos to 256 colours and weighs megabytes.
const FRAME_MS = 1000

export function OffTheClock({ label }: { label?: string }) {
  const reduce = Boolean(useReducedMotion())
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const photos = OFF_THE_CLOCK
  const running = !reduce && inView && !paused

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), FRAME_MS)
    return () => window.clearInterval(id)
  }, [running, photos.length])

  const current = photos[index]

  return (
    <figure
      ref={ref}
      className="mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* A tap (or click) flips to the next photo, so phones and reduced motion can still see them all. */}
      <button
        type="button"
        className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-[10px] bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        onClick={() => setIndex((i) => (i + 1) % photos.length)}
        aria-label={`Photo ${index + 1} of ${photos.length}: ${current.alt}. Show the next photo.`}
      >
        {/* All photos are stacked and loaded up front so each cut is instant. */}
        {photos.map((photo, i) => (
          <img
            key={photo.src}
            src={photo.src}
            alt=""
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ visibility: i === index ? 'visible' : 'hidden' }}
          />
        ))}
      </button>
      {label && (
        <figcaption className="mt-3 font-sans text-[0.75rem] font-semibold tracking-[0.14em] text-ink/60 uppercase">
          {label}
        </figcaption>
      )}
    </figure>
  )
}
