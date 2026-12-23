import { useState } from 'react'

const faceNames = ['front', 'right', 'back', 'left', 'top', 'bottom']

function getRotation(turn) {
  const cycle = Math.floor(turn / faceNames.length)
  const face = turn % faceNames.length
  const cycleDegrees = cycle * 360
  const yaw = face < 4
    ? cycleDegrees + face * 90
    : (cycle + 1) * 360
  const pitch = face < 4
    ? cycleDegrees
    : cycleDegrees + (face === 4 ? 90 : 270)

  return {
    '--cube-rotation-x': `${pitch}deg`,
    '--cube-rotation-y': `${yaw}deg`,
  }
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
          <span className="illustration-cube" style={getRotation(turn)}>
            {faceNames.map((face, index) => (
              <span className={`illustration-cube-face illustration-cube-face-${face}`} key={face}>
                <img
                  src={images[index]}
                  alt={`${title}, cube illustration ${index + 1}`}
                  loading="lazy"
                  draggable="false"
                />
                <svg className="illustration-cube-outline" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M1.6 1.3 C16 2.8 32 0.9 49.4 2.2 S82.3 1.5 98.2 1.4 C96.8 17 99 33 97.4 50 S98.8 82 98.4 98 C82.8 96.6 66.3 99.1 50 97.8 S17.4 98.9 1.8 98.1 C3.4 82.6 .8 66.5 2.4 50 S1.1 17.3 1.6 1.3 Z" />
                </svg>
              </span>
            ))}
          </span>
        </span>
      </button>
      <p className="illustration-cube-hint">Click to turn</p>
    </section>
  )
}
