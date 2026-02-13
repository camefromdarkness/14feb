import React from 'react'
import Image from '/yapitalsya.jpg'

const Collage: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>i'd take u to my infinity</h1>
      <div>
        <img src={Image} alt="Heart 1" style={{ maxWidth: '100%', height: 'auto' }} />
      </div>
    </div>
  )
}

export default Collage