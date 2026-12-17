
import React, { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import Hero from './Hero'
import ThreeScene from './ThreeScene'

const App = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const handleLoad = () => setIsLoaded(true)

    if (document.readyState === 'complete') {
      setIsLoaded(true)
    } else {
      window.addEventListener('load', handleLoad)
    }

    return () => window.removeEventListener('load', handleLoad)
  }, [])

  useEffect(() => {
    if (!isLoaded) return

    const tl = gsap.timeline()

    tl.to('.loader-top', {
      yPercent: -100,
      duration: 1.2,
      ease: 'power4.inOut'
    })

    tl.to('.loader-bottom', {
      yPercent: 100,
      duration: 1.2,
      ease: 'power4.inOut'
    }, '<')

    return () => tl.kill()
  }, [isLoaded])

  return (
    <div className='w-full h-screen relative overflow-hidden'>

      <Hero />
      <ThreeScene />

      {!isLoaded && (
        <div className="fixed inset-0 z-50 bg-black" />
      )}

      <div className="loader-top fixed top-0 left-0 w-full h-1/2 bg-black z-[60]" />

      <div className="loader-bottom fixed bottom-0 left-0 w-full h-1/2 bg-black z-[60]" />

    </div>
  )
}

export default App
