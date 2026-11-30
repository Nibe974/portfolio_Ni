export default function ArtworkHero() {
  return (
    <figure className="artwork-stage" aria-label="Animated sketch of three people">
      <div className="artwork-arrival">
        <div className="artwork-revolve">
          <img
            className="artwork-image"
            src="/images/three-people-sketch.png"
            alt="A hand-drawn sketch of three people"
          />
        </div>
      </div>
      <figcaption className="artwork-caption">A SMALL SKETCH. A LOT OF CHARACTER.</figcaption>
    </figure>
  )
}
