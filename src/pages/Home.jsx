import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ArtworkHero from '../components/ArtworkHero'
import { projects } from '../data/projects'

export default function Home() {
  const navigate = useNavigate()
  const [entering, setEntering] = useState(null)
  const timer = useRef()

  const enterProject = (project, origin) => {
    if (entering) return
    const projectIndex = projects.findIndex((entry) => entry.id === project.id)
    const accent = projectIndex % 2 ? '#FFD60A' : '#FF2E93'
    const revealOrigin = origin || { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    setEntering({ project, accent, origin: revealOrigin })
    timer.current = window.setTimeout(() => {
      navigate(`/project/${project.slug}`, { state: { accent, origin: revealOrigin } })
    }, 620)
  }

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <h1 id="home-title" className="artist-name">Nihal B.</h1>
          <a className="hero-scroll" href="#projects">SCROLL DOWN <span aria-hidden="true">↓</span></a>
        </motion.div>

        <ArtworkHero />
        <div className="artist-hero-footer" aria-hidden="true">
          <span>VISUAL ARTIST & DESIGNER</span>
          <span>SELECTED WORK — 2026</span>
        </div>
      </section>

      <motion.section
        className="project-index"
        aria-labelledby="project-index-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className="project-index-heading">
          <p className="eyebrow">DRAWINGS, IDEAS & DIGITAL WORLDS</p>
          <h2 id="project-index-title">Selected work <span>↘</span></h2>
        </div>
        <div className="project-index-grid">
          {projects.map((project, index) => (
            <button
              className="project-index-item"
              type="button"
              key={project.id}
              onClick={(event) => enterProject(project, { x: event.clientX, y: event.clientY })}
            >
              <span className="project-index-number">0{index + 1}</span>
              <img className="project-index-image" src={project.thumbnail} alt="" loading="lazy" />
              <span className="project-index-label">
                <span className="project-index-name">{project.title}</span>
                <span className="project-index-arrow" aria-hidden="true">↗</span>
              </span>
            </button>
          ))}
        </div>
      </motion.section>

      {entering && (
        <motion.div
          className="project-reveal"
          initial={{ clipPath: `circle(0px at ${entering.origin.x}px ${entering.origin.y}px)` }}
          animate={{ clipPath: `circle(150% at ${entering.origin.x}px ${entering.origin.y}px)` }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          style={{ backgroundColor: entering.accent }}
          aria-hidden="true"
        />
      )}
    </main>
  )
}
