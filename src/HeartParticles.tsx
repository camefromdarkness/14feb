import React, { useState } from 'react'

interface Particle {
  id: number
  left: number
  top: number
  duration: number
}

interface HeartParticlesProps {
  trigger: boolean
}

const HeartParticles: React.FC<HeartParticlesProps> = ({ trigger }) => {
  const [particles, setParticles] = useState<Particle[]>([])

  React.useEffect(() => {
    if (trigger) {
      const newParticles: Particle[] = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: Math.random() * 60 - 30,
        top: Math.random() * 60 - 30,
        duration: 1 + Math.random() * 0.5,
      }))
      setParticles(newParticles)

      setTimeout(() => setParticles([]), 1500)
    }
  }, [trigger])

  return (
    <>
      {particles.map((particle) => (
        <div
          key={particle.id}
          style={{
            position: 'absolute',
            fontSize: '1.5rem',
            animation: `burst ${particle.duration}s ease-out forwards`,
            transformOrigin: 'center',
            left: '50%',
            top: '50%',
            pointerEvents: 'none',
            '--tx': `${particle.left}px`,
            '--ty': `${particle.top}px`,
          } as React.CSSProperties & { '--tx': string; '--ty': string }}
        >
          💕
        </div>
      ))}
      <style>{`
        @keyframes burst {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0);
            opacity: 0;
          }
        }
      `}</style>
    </>
  )
}

export default HeartParticles
