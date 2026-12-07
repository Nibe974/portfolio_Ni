export default function ArtworkHero() {
  return (
    <a className="artwork-link" href="#projects" aria-label="Explore the project collection">
      <figure className="artwork-stage">
        <div className="artwork-arrival">
          <div className="artwork-revolve">
            <img
              className="artwork-image"
              src="/images/projects/me-and-the-blues/blues-01.webp"
              alt="Blue figures arranged in a circle on a white background"
            />
          </div>
        </div>
        <figcaption className="artwork-caption">CLICK TO EXPLORE — SELECTED WORK</figcaption>
      </figure>
    </a>
  )
}
