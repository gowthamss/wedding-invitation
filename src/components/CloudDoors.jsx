import { useState, useEffect, useImperativeHandle, forwardRef } from 'react'
import { motion } from 'framer-motion'

const CloudDoors = forwardRef(function CloudDoors({ onTransitionComplete }, ref) {
  const [isOpen, setIsOpen] = useState(false)
  const [phase, setPhase] = useState('initial')

  useImperativeHandle(ref, () => ({
    openDoors: handleClick,
  }))

  useEffect(() => {
    if (phase === 'closing') {
      const timer = setTimeout(() => {
        setPhase('closed')
        onTransitionComplete()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [phase, onTransitionComplete])

  const handleClick = () => {
    if (phase === 'initial') {
      setPhase('open')
      setTimeout(() => {
        setPhase('closing')
      }, 900)
    }
  }

  if (phase === 'closed') {
    return null
  }

  const leftVariants = {
    initial: { rotateY: -90, opacity: 0 },
    open: {
      rotateY: 0,
      opacity: 1,
      transition: { duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }
    },
    closing: {
      rotateY: -110,
      opacity: 0,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] }
    }
  }

  const rightVariants = {
    initial: { rotateY: 90, opacity: 0 },
    open: {
      rotateY: 0,
      opacity: 1,
      transition: { duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }
    },
    closing: {
      rotateY: 110,
      opacity: 0,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] }
    }
  }

  const glowVariants = {
    initial: { opacity: 0, scale: 0.8 },
    open: {
      opacity: [0, 1, 0.6],
      scale: [0.8, 1.2],
      transition: { duration: 0.9, ease: 'easeOut' }
    },
    closing: {
      opacity: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <>
      {/* Center glow effect */}
      <motion.div
        variants={glowVariants}
        initial="initial"
        animate={phase}
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(201,152,14,0.5) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 999,
          x: '-50%',
          y: '-50%',
        }}
      />

      {/* Left cloud door */}
      <motion.div
        variants={leftVariants}
        initial="initial"
        animate={phase}
        onClick={handleClick}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: '50vw',
          zIndex: 1000,
          pointerEvents: phase === 'initial' ? 'auto' : 'none',
          perspective: '1200px',
          transformOrigin: 'right center',
        }}
      >
        <svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', transform: 'scaleX(-1)' }}>
          <defs>
            <linearGradient id="cloudGrad-l" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#c2d9ca', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#fdf9f3', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path d="M400,0 C380,30 350,60 320,90 C290,70 250,100 220,130 C190,110 150,150 120,180 L100,800 L400,800 Z" fill="url(#cloudGrad-l)"/>
          <path d="M400,0 C380,20 360,40 340,65 C320,45 300,70 280,95 C260,75 240,100 220,125 L220,800 L400,800 Z" fill="#d4e0d8" opacity="0.8"/>
          <path d="M400,0 C390,15 370,30 350,50 C330,30 310,55 290,80 L290,800 L400,800 Z" fill="#e5ebe0" opacity="0.6"/>
        </svg>
      </motion.div>

      {/* Right cloud door */}
      <motion.div
        variants={rightVariants}
        initial="initial"
        animate={phase}
        onClick={handleClick}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '50vw',
          zIndex: 1000,
          pointerEvents: phase === 'initial' ? 'auto' : 'none',
          perspective: '1200px',
          transformOrigin: 'left center',
        }}
      >
        <svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="cloudGrad-r" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#c2d9ca', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#fdf9f3', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path d="M0,0 C20,30 50,60 80,90 C110,70 150,100 180,130 C210,110 250,150 280,180 L300,800 L0,800 Z" fill="url(#cloudGrad-r)"/>
          <path d="M0,0 C20,20 40,40 60,65 C80,45 100,70 120,95 C140,75 160,100 180,125 L180,800 L0,800 Z" fill="#d4e0d8" opacity="0.8"/>
          <path d="M0,0 C10,15 30,30 50,50 C70,30 90,55 110,80 L110,800 L0,800 Z" fill="#e5ebe0" opacity="0.6"/>
        </svg>
      </motion.div>
    </>
  )
})

export default CloudDoors
