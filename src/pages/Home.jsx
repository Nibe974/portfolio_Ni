import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ArtworkHero from '../components/ArtworkHero'
import IllustrationCube from '../components/IllustrationCube'
import ImageLightbox from '../components/ImageLightbox'
import { projects } from '../data/projects'

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero" aria-label="Landing illustration">
        <div className="hero-copy">
          <a className="hero-scroll" href="#projects">SCROLL DOWN <span aria-hidden="true">↓</span></a>
        </div>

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
        viewport={{ once: true, amount: 0.01 }}
        transition={{ duration: 0.55 }}
      >
        <div className="project-index-heading">
          <div>
            <p className="eyebrow">PROJECTS INDEX</p>
            <h1 id="project-index-title">Selected work</h1>
          </div>
          <span className="project-count">01 — {String(projects.length).padStart(2, '0')}</span>
        </div>
        {projects.map((project) => (
          <Fragment key={project.id}>
            <article className={`project-entry project-${project.slug}`}>
              <div className="project-entry-info">
                <p className="project-entry-title">{project.title}</p>
                <p className="project-entry-year">{project.year}</p>
                <p className="project-entry-description">{project.description}</p>
                <Link className="project-entry-open" to={`/project/${project.slug}`}>
                  View project <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <ImageLightbox title={project.title} images={project.images}>
                {(openImage) => (
                  <div className="project-entry-gallery" aria-label={`${project.title} images`}>
                    {project.images.map((image, imageIndex) => (
                      <button
                        className="project-image-link"
                        type="button"
                        key={image}
                        aria-label={`Open ${project.title}, image ${imageIndex + 1}`}
                        onClick={(event) => openImage(imageIndex, event)}
                      >
                        <img
                          src={image}
                          alt={`${project.title}, image ${imageIndex + 1}`}
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </ImageLightbox>
            </article>
            {project.id === '01' && (
              <IllustrationCube images={project.images.slice(0, 6)} title={project.title} />
            )}
          </Fragment>
        ))}
      </motion.section>
    </main>
  )
}
