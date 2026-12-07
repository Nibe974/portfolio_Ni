import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ArtworkHero from '../components/ArtworkHero'
import { projects } from '../data/projects'

export default function Home() {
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
        id="projects"
        aria-labelledby="project-index-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className="project-index-heading">
          <div>
            <p className="eyebrow">PROJECTS INDEX</p>
            <h2 id="project-index-title">Selected work</h2>
          </div>
          <span className="project-count">01 — {String(projects.length).padStart(2, '0')}</span>
        </div>
        {projects.map((project) => (
          <article className="project-entry" key={project.id}>
            <div className="project-entry-info">
              <p className="project-entry-title">{project.title}</p>
              <p className="project-entry-year">{project.year}</p>
              <p className="project-entry-description">{project.description}</p>
              <Link className="project-entry-open" to={`/project/${project.slug}`}>
                View project <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="project-entry-gallery" aria-label={`${project.title} images`}>
              {project.images.map((image, imageIndex) => (
                <Link
                  className="project-image-link"
                  to={`/project/${project.slug}`}
                  key={image}
                  aria-label={`Open ${project.title}, image ${imageIndex + 1}`}
                >
                  <img
                    src={image}
                    alt={`${project.title}, image ${imageIndex + 1}`}
                    loading="lazy"
                  />
                </Link>
              ))}
            </div>
          </article>
        ))}
      </motion.section>
    </main>
  )
}
