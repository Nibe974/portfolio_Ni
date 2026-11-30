export default function ArtworkHero() {
  return (
    <a className="artwork-link" href="#projects" aria-label="Explore the project collection">
      <figure className="artwork-stage">
        <div className="artwork-arrival">
          <div className="artwork-revolve">
            <img
              className="artwork-image"
              src="/images/three-people-sketch.png"
              alt="A hand-drawn sketch of three people"
            />
          </div>
        </div>
        <figcaption className="artwork-caption">CLICK TO EXPLORE — SELECTED WORK</figcaption>
      </figure>
    </a>
  )
}
