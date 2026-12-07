import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] } },
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((project) => project.slug === slug)
  const project = projects[projectIndex]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!project) {
    return (
      <main className="not-found page-shell">
        <p className="eyebrow">404 — NOT A PROJECT (YET)</p>
        <h1>Well, this is awkward.</h1>
        <Link className="text-link" to="/">Back to all projects <span>↗</span></Link>
      </main>
    )
  }

  return (
    <main className="detail-page page-shell">
      <motion.div variants={reveal} initial="hidden" animate="show" className="detail-heading">
        <Link to="/" className="back-link"><span aria-hidden="true">←</span> Back to all projects</Link>
        <p className="eyebrow">{project.id} / SELECTED WORK / {project.year}</p>
        <h1>{project.title}<span className="title-period">.</span></h1>
        <p className="detail-intro">{project.description}</p>
        <div className="project-meta">
          <div><span className="meta-label">MY ROLE</span><strong>{project.role}</strong></div>
          <div><span className="meta-label">TOOLS &amp; MEDIUM</span><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>
        </div>
      </motion.div>

      <motion.figure className="detail-hero-image" variants={reveal} initial="hidden" animate="show" transition={{ delay: 0.12 }}>
        <img src={project.thumbnail} alt={`Cover image from ${project.title}`} />
      </motion.figure>

      <motion.section className="gallery" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.16 }}>
        <div className="gallery-grid">
          {project.images.map((image, index) => (
            <figure className={`gallery-image gallery-image-${index + 1}`} key={`${project.id}-${index}`}>
              <img src={image} alt={`${project.title}, image ${index + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      </motion.section>

      {(project.liveUrl || project.githubUrl || project.behanceUrl) && (
        <div className="project-links">
          {project.liveUrl && <a className="button button-dark" href={project.liveUrl} target="_blank" rel="noreferrer">Visit the live site <span>↗</span></a>}
          {project.githubUrl && <a className="button button-outline" href={project.githubUrl} target="_blank" rel="noreferrer">Peek at the code <span>↗</span></a>}
          {project.behanceUrl && <a className="button button-outline" href={project.behanceUrl} target="_blank" rel="noreferrer">View on Behance <span>↗</span></a>}
        </div>
      )}

      {projects.length > 1 && (
        <Link to={`/project/${projects[(projectIndex + 1) % projects.length].slug}`} className="next-project">
          <span className="eyebrow">NEXT PROJECT</span>
          <span className="next-title">{projects[(projectIndex + 1) % projects.length].title}</span>
        </Link>
      )}
    </main>
  )
}
