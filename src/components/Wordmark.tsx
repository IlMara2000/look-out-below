import { useEffect, useId, useRef } from 'react'

import { cx } from '../lib/cx'

/*
  The stacked logotype. The two O's in LOOK are eyes: their pupils look up
  and drift toward the pointer. With reduced motion they hold still.
*/
function Eye() {
  return (
    <span className="relative inline-block">
      O
      <span aria-hidden="true" className="absolute top-[29.5%] left-1/2 block h-[41%] w-[0.24em] -translate-x-1/2 overflow-hidden rounded-[50%]" style={{ background: 'var(--eye-white, var(--color-paper))' }}>
        <span className="absolute top-[12%] left-1/2 block size-[0.16em] transition-transform duration-150 ease-out" style={{ transform: 'translate(calc(-50% + var(--look-x, 0) * 0.04em), calc(var(--look-y, -0.6) * 0.03em))' }}>
          <span className="round block h-full w-full animate-blink rounded-full" style={{ background: 'var(--eye-ink, var(--color-ink))' }} />
        </span>
      </span>
    </span>
  )
}

export function Wordmark({ className, as: As = 'h1', follow = true }: { className?: string; as?: 'h1' | 'div'; follow?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !follow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const lookAt = (clientX: number, clientY: number) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const dx = (clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)
        const dy = (clientY - (r.top + r.height * 0.2)) / (window.innerHeight / 2)
        el.style.setProperty('--look-x', String(Math.max(-1, Math.min(1, dx))))
        el.style.setProperty('--look-y', String(Math.max(-1, Math.min(0.6, dy))))
      })
    }
    const onPointer = (e: PointerEvent) => lookAt(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0] ?? e.changedTouches[0]
      if (touch) lookAt(touch.clientX, touch.clientY)
    }
    window.addEventListener('pointermove', onPointer)
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchstart', onTouch)
    }
  }, [follow])
  return (
    <As ref={ref as never} role={As === 'div' ? 'img' : undefined} aria-label="Look Out Below" className={cx('font-display leading-[0.8] font-black tracking-[-0.005em] text-ink select-none', className)}>
      <span aria-hidden="true" className="block">
        L<Eye />
        <Eye />K
      </span>
      <span aria-hidden="true" className="block">
        OUT
      </span>
      <span aria-hidden="true" className="block">
        BELOW
      </span>
    </As>
  )
}

/*
  The mark: a teacup on its way down, and two eyes looking straight up at it. That is the
  whole game in one drawing, so it works at 16 px next to a browser tab and at 200 px on a
  poster. Same shapes as the game: ink outline, paper fill, round joints.
*/
export function LogoMark({ className, follow = true }: { className?: string; follow?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pupilsRef = useRef<SVGGElement>(null)
  // The clip id has to be unique: the header and the footer both draw this mark.
  const clipId = `eye-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  useEffect(() => {
    const svg = svgRef.current
    const pupils = pupilsRef.current
    if (!svg || !pupils || !follow) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rest = () => {
      pupils.style.transform = 'translate(0px, 0px)'
    }
    const shift = (x: number, y: number) => {
      pupils.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`
    }
    // A finger or a pointer near the mark: the pupils lean toward it and stop at the eye rim.
    const lookAt = (clientX: number, clientY: number) => {
      const r = svg.getBoundingClientRect()
      const dx = (clientX - (r.left + r.width / 2)) / Math.max(70, r.width * 2.2)
      const dy = (clientY - (r.top + r.height * 0.55)) / Math.max(70, r.height * 2.2)
      // Wide travel on purpose: the mark is only 34 px wide, so a shy 0.2 unit lean would not read.
      shift(Math.max(-2, Math.min(2, dx * 3)), Math.max(-1.2, Math.min(1.8, dy * 3)))
    }
    const onPointer = (e: PointerEvent) => lookAt(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0] ?? e.changedTouches[0]
      if (touch) lookAt(touch.clientX, touch.clientY)
    }
    window.addEventListener('pointermove', onPointer)
    window.addEventListener('pointerdown', onPointer)
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('touchend', rest, { passive: true })
    window.addEventListener('touchcancel', rest, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchend', rest)
      window.removeEventListener('touchcancel', rest)
    }
  }, [follow])

  return (
    <svg ref={svgRef} viewBox="0 0 40 40" className={cx('block text-ink', className)} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <circle cx="14.3" cy="32.8" r="3.9" />
          <circle cx="25.7" cy="32.8" r="3.9" />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M10 5.6h20c0 8.2-4.6 12.8-10 12.8S10 13.8 10 5.6Z" fill="#fff" />
        <path d="M30 9.2c4.3 0 4.3 6.4 0 6.4" />
        <path d="M7 20.6h26" />
      </g>
      <g fill="#fff" stroke="currentColor" strokeWidth="2.4">
        <circle cx="14.3" cy="32.8" r="5.1" />
        <circle cx="25.7" cy="32.8" r="5.1" />
      </g>
      <g ref={pupilsRef} clipPath={`url(#${clipId})`} fill="currentColor" style={{ transition: 'transform 140ms ease-out' }}>
        <circle cx="14.3" cy="31.5" r="1.7" />
        <circle cx="25.7" cy="31.5" r="1.7" />
      </g>
    </svg>
  )
}

/** The header lockup: the mark and the name. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-[34px] w-[34px] shrink-0" />
      <span className="font-display text-[1.375rem] leading-none font-black">Look Out Below</span>
    </span>
  )
}
