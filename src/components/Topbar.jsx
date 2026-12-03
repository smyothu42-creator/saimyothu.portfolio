import { useEffect, useRef } from 'react'
import { Icon } from './ui'
import { CASES, HOME_WORK } from '../data'

export default function Topbar({ path }) {
  const about = path === '/me' || path === '/about'
  const contact = path === '/contact'
  const ref = useRef(null)
  const backRef = useRef(null)
  const progressRef = useRef(null)
  const isCase = /^\/work\/[\w-]+\/?$/.test(path)
  const projects = HOME_WORK.filter((slug) => CASES.some((project) => project.slug === slug))
  const currentIndex = projects.indexOf(path.split('/')[2])
  const nextSlug = projects[(Math.max(0, currentIndex) + 1) % projects.length]

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let lastY = window.scrollY
    let heading = 0
    const onScroll = () => {
      const y = window.scrollY
      // Ignore smooth-scroll jitter; only a clear direction change counts.
      if (Math.abs(y - lastY) > 3) {
        heading = y > lastY ? 1 : -1
        lastY = y
      }
      const hidden = heading === 1 && y > 80
      el.classList.toggle('is-hidden', hidden)
      el.inert = hidden
      const back = backRef.current
      if (back) {
        back.classList.toggle('is-visible', hidden)
        back.inert = !hidden
        back.setAttribute('aria-hidden', String(!hidden))
      }
      const progress = progressRef.current
      if (progress) {
        const distance = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        const fraction = distance > 0 ? Math.min(1, Math.max(0, y / distance)) : 0
        progress.style.setProperty('--case-progress', fraction)
        progress.setAttribute('aria-valuenow', String(Math.round(fraction * 100)))
      }
    }
    let frame = 0
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; onScroll() })
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(el)
    resize.observe(document.documentElement)
    if (backRef.current) resize.observe(backRef.current)
    onScroll()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [path])

  return (
    <>
    <header className="em-top" ref={ref}>
      <a className="em-word" href="/">Sai Myo Thu</a>
      <nav aria-label="Main">
        <a href="/about" aria-current={about ? 'page' : undefined}>About</a>
        <a href="/contact" aria-current={contact ? 'page' : undefined}>Contact</a>
      </nav>
    </header>
    {isCase && (
      <>
      <nav className="em-case-nav" ref={backRef} inert aria-hidden="true" aria-label="Case study navigation">
        <a href="/" data-back>
          <Icon name="arrowLeft" />
          <span>Back</span>
        </a>
        <a href={`/work/${nextSlug}`}>
          <span>Next Project</span>
          <Icon name="arrowRight" />
        </a>
      </nav>
      <div className="em-case-progress" ref={progressRef} role="progressbar"
        aria-label="Case study reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
        <span />
      </div>
      </>
    )}
    </>
  )
}
