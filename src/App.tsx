import './App.css'
import { useState } from 'react'
import Collage from './collage'
import FloatingHearts from './FloatingHearts'
import HeartParticles from './HeartParticles'
import confetti from 'canvas-confetti'

function App() {
  const [size, setSize] = useState<number>(16)
  const [showCollage, setShowCollage] = useState<boolean>(false)
  const [particleTrigger, setParticleTrigger] = useState<boolean>(false)
  const [showFloatingHearts, setShowFloatingHearts] = useState<boolean>(false)
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })

  const handleYesClick = () => {
    // Конфетти
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    })
    

    setShowCollage(true)
    setShowFloatingHearts(true)
  }

  const handleParticleTrigger = () => {
    setParticleTrigger(true)
    setTimeout(() => setParticleTrigger(false), 100)
  }

  const handleNoMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const randomX = (Math.random() - 0.5) * 200
    const randomY = (Math.random() - 0.5) * 200
    setNoButtonPos({ x: randomX, y: randomY })
    handleParticleTrigger()
  }

  return (
    <>
      {showFloatingHearts && <FloatingHearts />}
      {showCollage ? (
        <Collage />
      ) : (
        <div style={{ textAlign: 'center', paddingTop: '100px' }}>
          <p style={{ fontSize: '24px' }}>Will u be my valentine?</p>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <button
              onClick={handleYesClick}
              style={{
                fontSize: `${size}px`,
                transition: "0.3s",
                padding: '10px 20px',
                margin: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              yes
            </button>
            <HeartParticles trigger={particleTrigger} />
          </div>
          <button
            onMouseEnter={handleNoMouseEnter}
            onClick={() => setSize((prev: number) => prev + 2)}
            style={{
              position: 'relative',
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              transition: 'transform 0.2s ease-out',
              padding: '10px 20px',
              margin: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            no
          </button>
        </div>
      )}
    </>
  )
}

export default App
