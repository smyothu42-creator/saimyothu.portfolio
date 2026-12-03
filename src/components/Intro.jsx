import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { scroller } from '../scroll'

gsap.registerPlugin(useGSAP)

// Mounted once at document boot, outside the route tree.
export default function Intro() {
  const overlayRef = useRef(null)
  const [done, setDone] = useState(false)

  useGSAP((context, contextSafe) => {
    const overlay = overlayRef.current
    const word = overlay.querySelector('.intro-wordmark')
    const gradient = overlay.querySelector('.intro-wordmark-gradient')
    const background = overlay.querySelector('.intro-background')
    const app = document.querySelector('#root > .em-root')
    const target = app?.querySelector('.em-stage-bar .em-hand, .em-top .em-word')
    let cancelled = false
    let finished = false
    let timeline

    document.documentElement.classList.add('is-intro')
    if (app) app.inert = true

    const release = () => {
      document.documentElement.classList.remove('is-intro')
      if (app) app.inert = false
      scroller.lenis?.start()
      if (target) gsap.set(target, { clearProps: 'visibility,opacity' })
    }
    const finish = () => {
      if (cancelled || finished) return
      finished = true
      timeline?.kill()
      release()
      setDone(true)
    }
    const timeout = window.setTimeout(finish, 6000)
    const onKey = (event) => { if (event.key === 'Escape') finish() }
    window.addEventListener('keydown', onKey)

    const start = contextSafe(() => {
      if (cancelled || finished) return
      scroller.lenis?.stop()
      if (target) gsap.set(target, { autoAlpha: 0 })
      gsap.set(word, { autoAlpha: 1, xPercent: -50, yPercent: -50, transformOrigin: '50% 50%' })
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // Fill is the slow hero beat; every post-fill step stays quick. All
      // timings live here so the whole sequence is tunable from one place.
      const t = reduced
        ? { fillStart: 0, fill: 0.15, hold: 0, dock: 0.15, fade: 0.15, crossfade: 0.15 }
        : { fillStart: 0.22, fill: 1.5, hold: 0.15, dock: 0.7, fade: 0.5, crossfade: 0.15 }

      timeline = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: finish })
        .addLabel('fill', t.fillStart)
        // Overshoot the wordmark bounds so the script's trailing swash is fully
        // revealed before the logo moves.
        .to(gradient, { clipPath: 'inset(-35% -45% -35% 0%)', duration: t.fill }, 'fill')
        .addLabel('dock', reduced ? '>' : `+=${t.hold}`)

      if (target && !reduced) {
        timeline.to(word, {
          x: () => { const rect = target.getBoundingClientRect(); return rect.left + rect.width / 2 - window.innerWidth / 2 },
          y: () => { const rect = target.getBoundingClientRect(); return rect.top + rect.height / 2 - window.innerHeight / 2 },
          scale: () => parseFloat(getComputedStyle(target).fontSize) / parseFloat(getComputedStyle(word).fontSize),
          duration: t.dock,
        }, 'dock')
      }
      timeline.to(background, { opacity: 0, duration: t.fade }, 'dock')
      if (target && !reduced) {
        // Hold the gradient through the move, then crossfade into the real
        // header mark as it lands, overlapping the tail of the dock tween.
        timeline.to(gradient, { opacity: 0, duration: t.crossfade }, `dock+=${t.dock - t.crossfade}`)
          .to(target, { autoAlpha: 1, duration: t.crossfade, ease: 'power1.out' }, '<')
      }
      // No target (e.g. standalone Flowy) uses a fade instead of a false landing.
      if (!target || reduced) timeline.to(word, { opacity: 0, duration: t.crossfade }, 'dock')
    })
    Promise.all([document.fonts.load('40px "Pristine Script"'), document.fonts.ready]).then(start, finish)

    return () => {
      cancelled = true
      window.clearTimeout(timeout)
      window.removeEventListener('keydown', onKey)
      release()
    }
  }, { scope: overlayRef })

  if (done) return null
  return (
    <div className="intro-overlay" ref={overlayRef}>
      <div className="intro-background" />
      <div className="intro-wordmark" aria-hidden="true">
        <span className="intro-wordmark-base">Sai Myo Thu</span>
        <span className="intro-wordmark-gradient">Sai Myo Thu</span>
      </div>
      <span className="sr-only" role="status">Welcome to Sai Myo Thu’s portfolio</span>
    </div>
  )
}
