import type { CSSProperties } from 'react'
import './Bouquet.css'

type FlowerConfig = {
  x: number
  y: number
  size: number
  stem: number
  tilt: number
  delay: number
  z: number
}

type CSSVars = CSSProperties & {
  '--x'?: string
  '--y'?: string
  '--size'?: string
  '--stem'?: string
  '--tilt'?: string
  '--delay'?: string
}

const flowers: FlowerConfig[] = [
  // fila trasera superior (7)
  { x: -216, y: -160, size: 88, stem: 172, tilt: -10, delay: 0.06, z: 2 },
  { x: -144, y: -168, size: 94, stem: 180, tilt: -7, delay: 0.14, z: 2 },
  { x: -72, y: -174, size: 100, stem: 188, tilt: -4, delay: 0.22, z: 2 },
  { x: 0, y: -178, size: 112, stem: 198, tilt: 0, delay: 0.30, z: 2 },
  { x: 72, y: -174, size: 100, stem: 188, tilt: 4, delay: 0.38, z: 2 },
  { x: 144, y: -168, size: 94, stem: 180, tilt: 7, delay: 0.46, z: 2 },
  { x: 216, y: -160, size: 88, stem: 172, tilt: 10, delay: 0.54, z: 2 },

  // fila media alta (6)
  { x: -186, y: -112, size: 88, stem: 136, tilt: -8, delay: 0.62, z: 4 },
  { x: -112, y: -116, size: 94, stem: 142, tilt: -5, delay: 0.70, z: 4 },
  { x: -38, y: -120, size: 100, stem: 146, tilt: -2, delay: 0.78, z: 4 },
  { x: 38, y: -120, size: 100, stem: 146, tilt: 2, delay: 0.86, z: 4 },
  { x: 112, y: -116, size: 94, stem: 142, tilt: 5, delay: 0.94, z: 4 },
  { x: 186, y: -112, size: 88, stem: 136, tilt: 8, delay: 1.02, z: 4 },

  // fila media baja (5)
  { x: -146, y: -60, size: 86, stem: 100, tilt: -7, delay: 1.10, z: 6 },
  { x: -74, y: -62, size: 92, stem: 104, tilt: -3, delay: 1.18, z: 6 },
  { x: 0, y: -64, size: 100, stem: 108, tilt: 0, delay: 1.26, z: 7 },
  { x: 74, y: -62, size: 92, stem: 104, tilt: 3, delay: 1.34, z: 6 },
  { x: 146, y: -60, size: 86, stem: 100, tilt: 7, delay: 1.42, z: 6 },

  // fila frontal parcialmente escondida (4)
  { x: -112, y: 2, size: 84, stem: 66, tilt: -6, delay: 1.50, z: 9 },
  { x: -36, y: 8, size: 90, stem: 58, tilt: -2, delay: 1.58, z: 10 },
  { x: 36, y: 8, size: 90, stem: 58, tilt: 2, delay: 1.66, z: 10 },
  { x: 112, y: 2, size: 84, stem: 66, tilt: 6, delay: 1.74, z: 9 },
]

const outerPetals = Array.from({ length: 20 })
const innerPetals = Array.from({ length: 14 })

export default function Bouquet() {
  return (
    <div className="bouquet-scene" aria-hidden="true">
      <div className="bouquet-shadow" />
      <div className="bouquet-glow" />

      <div className="bouquet">
        <div className="bouquet-back-wrap bouquet-back-wrap-left" />
        <div className="bouquet-back-wrap bouquet-back-wrap-right" />

        <div className="bouquet-flowers">
          {flowers.map((flower, index) => {
            const style: CSSVars = {
              '--x': `${flower.x}px`,
              '--y': `${flower.y}px`,
              '--size': `${flower.size}px`,
              '--stem': `${flower.stem}px`,
              '--tilt': `${flower.tilt}deg`,
              '--delay': `${flower.delay}s`,
              zIndex: flower.z,
            }

            return (
              <div className="flower" style={style} key={index}>
                <span className="stem" />
                <span className="leaf leaf-left" />
                <span className="leaf leaf-right" />

                <div className="bloom">
                  <div className="petals petals-outer">
                    {outerPetals.map((_, petalIndex) => (
                      <span
                        key={`outer-${petalIndex}`}
                        className="petal"
                        style={{ ['--i' as string]: petalIndex } as CSSProperties}
                      />
                    ))}
                  </div>

                  <div className="petals petals-inner">
                    {innerPetals.map((_, petalIndex) => (
                      <span
                        key={`inner-${petalIndex}`}
                        className="petal"
                        style={{ ['--i' as string]: petalIndex } as CSSProperties}
                      />
                    ))}
                  </div>

                  <span className="disc" />
                  <span className="disc-texture" />
                </div>
              </div>
            )
          })}
        </div>

        <div className="bouquet-front">
          <div className="bouquet-lip" />
          <div className="bouquet-paper bouquet-paper-left" />
          <div className="bouquet-paper bouquet-paper-center" />
          <div className="bouquet-paper bouquet-paper-right" />
          <div className="bouquet-band">Te amo gorda</div>
        </div>
      </div>
    </div>
  )
}