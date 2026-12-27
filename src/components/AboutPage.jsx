import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ABOUT, PROFILE, TESTIMONIALS } from '../data'
import { newestFirst } from '../dates'

const spanLabel = (role) => (role.end ? `${role.start.slice(0, 4)}—${role.end.slice(0, 4)}` : 'Current')

export default function AboutPage({ animateNotes = true, notesEntered = false }) {
  const notesRef = useRef(null)
  const roles = newestFirst(ABOUT.experience)
  const notes = TESTIMONIALS.filter((p) => !p.placeholder)
  const firstYear = Math.min(...roles.map((r) => +r.start.slice(0, 4)))
  const thisYear = new Date().getFullYear()
  const current = roles[0]
  const chapters = Object.entries(ABOUT.years).map(([year, entry]) => ({
    year,
    text: entry.text,
  }))

  useLayoutEffect(() => {
    const section = notesRef.current
    if (!animateNotes || !section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const title = section.querySelector('.about-notes-title')
    const items = [title, ...section.querySelectorAll('.about-notes-list > li')].filter(Boolean)
    // PagePane already lands the testimonials that are on screen when About
    // opens from home; keep only the below-fold ones for the scroll reveal.
    const pending = notesEntered ? items.filter((item) => {
      const r = item.getBoundingClientRect()
      return r.top >= window.innerHeight || r.bottom <= 0
    }) : items
    const ctx = gsap.context(() => {
      gsap.set(pending, { opacity: 0, y: 18 })
    }, section)
    const io = new IntersectionObserver((entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top)
      entering.forEach((entry) => io.unobserve(entry.target))
      const tl = gsap.timeline()
      entering.forEach((entry, i) => {
        tl.to(entry.target, { opacity: 1, y: 0, duration: entry.target === title ? 0.52 : 0.4, ease: 'power2.out' }, i * 0.15)
      })
    }, { threshold: 0.15 })
    pending.forEach((item) => io.observe(item))
    return () => {
      io.disconnect()
      gsap.killTweensOf(items)
      ctx.revert()
    }
  }, [animateNotes, notesEntered])

  return (
    <article className="about">
      <section className="about-hero">
        <div className="about-wrap">
          <div className="about-spread">
            <div className="about-hero-copy">
              <h1 className="about-title">Love to transform complex problems to simple solutions.</h1>
              <div className="about-bio">
                {ABOUT.bio.map((p, i) => (
                  <p key={p} className={i === 0 ? 'about-standfirst' : undefined}>{p}</p>
                ))}
              </div>
              <dl className="about-facts">
                <div>
                  <dt>Based in</dt>
                  <dd>Yangon, Myanmar</dd>
                </div>
                <div>
                  <dt>Currently</dt>
                  <dd>{current.shortRole ?? current.role} at {current.co}</dd>
                </div>
                <div>
                  <dt>Designing since</dt>
                  <dd>{firstYear}</dd>
                </div>
              </dl>
            </div>
            <figure className="about-portrait">
              <img
                className="about-hero-photo"
                src="/sai-swc-color.jpg"
                alt="Sai Myo Thu in a grey polo shirt at a bookshop, language books behind him"
                width="1600"
                height="1600"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="about-journey" aria-labelledby="about-journey-title">
        <div className="about-wrap">
          <div className="about-sec-head">
            <h2 id="about-journey-title">{ABOUT.experienceLead[0]}</h2>
            <span className="about-sec-meta">{chapters[0].year}—{chapters[chapters.length - 1].year}</span>
          </div>
          <ol className="about-journey-list">
            {chapters.map((chapter, i) => (
              <li className={'about-chapter' + (i === chapters.length - 1 ? ' is-now' : '')} key={chapter.year}>
                <p className="about-chapter-year">{chapter.year}</p>
                <p className="about-chapter-text">{chapter.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-essay" aria-label="Photographs from talks and the floor">
        <div className="about-wrap about-essay-grid">
          {ABOUT.photos.map((photo) => (
            <figure className="about-shot" key={photo.src}>
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                style={photo.position ? { objectPosition: photo.position } : undefined}
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="about-notes" aria-labelledby="about-notes-title" ref={notesRef}>
        <div className="about-wrap">
          <div className="about-sec-head">
            <h2 id="about-notes-title" className="about-notes-title">What people I’ve worked with say about me.</h2>
          </div>
          <ul className="about-notes-list">
            {notes.map((p) => (
              <li key={p.name}>
                <figure>
                  <figcaption>
                    {p.photo && <img src={p.photo} alt="" width="44" height="44" />}
                    <span>
                      <strong>{p.name}</strong>
                      {p.role}
                    </span>
                  </figcaption>
                  <blockquote>
                    <p>“{p.quote}”</p>
                  </blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-xp" aria-labelledby="about-xp-title">
        <div className="about-wrap">
          <div className="about-sec-head about-xp-head">
            <h2 id="about-xp-title">Experience</h2>
            <span className="about-sec-meta">{firstYear}—{thisYear}</span>
          </div>
          <ol className="about-xp-list">
            {roles.map((r) => (
              <li key={r.co + r.start}>
                <span className="about-xp-co">{r.co}</span>
                <span className="about-xp-role">{r.role}</span>
                <span className="about-xp-years">{spanLabel(r)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="about-colophon">
        <div className="about-wrap">
          <p>{PROFILE.signoff}</p>
          <a href="/contact">Get in touch</a>
        </div>
      </footer>
    </article>
  )
}
