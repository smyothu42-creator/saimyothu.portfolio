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
    const base = overlay.querySelector('.intro-wordmark-base')
    const gradient = overlay.querySelector('.intro-wordmark-gradient')
    const glow = overlay.querySelector('.intro-wordmark-glow')
    const sheen = overlay.querySelector('.intro-wordmark-sheen')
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
      // Leading/trailing edges lean a few percent so the wipe reads as a brush
      // stroke, and both ends clear the line box so the script's swash is
      // fully covered before the logo docks.
      const fillFrom = 'polygon(-64% -35%, -16% -35%, -8% 135%, -56% 135%)'
      const fillTo = 'polygon(-16% -35%, 124% -35%, 132% 135%, -8% 135%)'
      gsap.set(gradient, { clipPath: fillFrom })
      gsap.set(glow, { backgroundPosition: '75% 50%', autoAlpha: 0 })
      gsap.set(sheen, { backgroundPosition: '0% 50%', autoAlpha: 0 })
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // Fill is the slow hero beat; every post-fill step stays quick. All
      // timings live here so the whole sequence is tunable from one place.
      const t = reduced
        ? { fillStart: 0, fill: 0.15, hold: 0, dock: 0.15, fade: 0.15, crossfade: 0.15 }
        : { fillStart: 0.22, fill: 1.6, hold: 0.15, dock: 0.7, fade: 0.5, crossfade: 0.15 }

      timeline = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: finish })
        .addLabel('fill', t.fillStart)
        // The grey base soaks darker as colour arrives and the mark settles a
        // hair as the stroke lands.
        .fromTo(base, { opacity: 0.45 }, { opacity: 1, duration: reduced ? t.fill : 0.9, ease: 'sine.out' }, 'fill')
        .fromTo(word, { scale: reduced ? 1 : 1.015 }, { scale: 1, duration: reduced ? t.fill : 1.2, ease: 'power2.out' }, 'fill')
        // Overshoot the wordmark bounds so the script's trailing swash is fully
        // revealed before the logo moves.
        .to(gradient, { clipPath: fillTo, duration: t.fill }, 'fill')
        .addLabel('dock', reduced ? '>' : `+=${t.hold}`)

      if (!reduced) {
        // Wet edge tracks the wipe boundary (75% -> 25% maps the band across
        // the 3x-wide gradient), then a specular pass as the mark lands.
        timeline
          .to(glow, { autoAlpha: 1, backgroundPosition: '25% 50%', duration: t.fill }, 'fill')
          .to(glow, { autoAlpha: 0, duration: 0.35, ease: 'power1.out' }, `fill+=${t.fill - 0.35}`)
          .fromTo(sheen,
            { backgroundPosition: '0% 50%', autoAlpha: 0.85 },
            { backgroundPosition: '100% 50%', autoAlpha: 0, duration: 0.6, ease: 'power2.out', immediateRender: false },
            'dock-=0.1')
      }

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
        <span className="intro-wordmark-glow">Sai Myo Thu</span>
        <span className="intro-wordmark-sheen">Sai Myo Thu</span>
      </div>
      <span className="sr-only" role="status">Welcome to Sai Myo Thu’s portfolio</span>
    </div>
  )
}
