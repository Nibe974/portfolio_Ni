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
          <p className="eyebrow"><span className="status-dot" /> INDEPENDENT DESIGNER & DEVELOPER</p>
          <h1 id="home-title">Good work.<br />Slightly <span className="hand-underline">unexpected.</span></h1>
          <p className="hero-description">I turn ambitious ideas into useful, human things for the web. Usually with fewer meetings.</p>
          <p className="hero-nudge">Meet the cast. Browse the work. <span aria-hidden="true">↘</span></p>
        </motion.div>

        <ArtworkHero />
        <p className="home-footnote">A little sketch of three people, given some room to move. The work is just below.</p>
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
          <p className="eyebrow">A FEW THINGS I’VE MADE</p>
          <h2 id="project-index-title">The work <span>↘</span></h2>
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
              <span className="project-index-name">{project.title}</span>
              <span className="project-index-arrow" aria-hidden="true">↗</span>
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
