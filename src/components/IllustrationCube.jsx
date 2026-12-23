import { useState } from 'react'

const faceNames = ['front', 'right', 'back', 'left', 'top', 'bottom']
const restingTiltX = -18
const restingTiltY = -24

function getRotation(turn) {
  const cycle = Math.floor(turn / faceNames.length)
  const face = turn % faceNames.length
  const cycleDegrees = cycle * 360
  const yaw = face < 4
    ? restingTiltY + cycleDegrees + face * 90
    : restingTiltY + (cycle + 1) * 360
  const pitch = face < 4
    ? restingTiltX + cycleDegrees
    : restingTiltX + cycleDegrees + (face === 4 ? 90 : 270)

  return `rotateX(${pitch}deg) rotateY(${yaw}deg)`
}

export default function IllustrationCube({ images, title }) {
  const [turn, setTurn] = useState(0)
  const currentFace = turn % faceNames.length

  return (
    <section className="illustration-cube-section" aria-label={`${title} illustration cube`}>
      <p className="illustration-cube-label">A few more sloth sketches</p>
      <button
        className="illustration-cube-button"
        type="button"
        aria-label={`Rotate illustration cube. Showing illustration ${currentFace + 1} of 6`}
        onClick={() => setTurn((currentTurn) => currentTurn + 1)}
      >
        <span className="illustration-cube-stage">
          <span className="illustration-cube" style={{ transform: getRotation(turn) }}>
            {faceNames.map((face, index) => (
              <span className={`illustration-cube-face illustration-cube-face-${face}`} key={face}>
                <img
                  src={images[index]}
                  alt={`${title}, cube illustration ${index + 1}`}
                  loading="lazy"
                  draggable="false"
                />
              </span>
            ))}
          </span>
        </span>
      </button>
      <p className="illustration-cube-hint">Click to turn</p>
    </section>
  )
}
