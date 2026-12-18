import React from 'react'
import Hero from './Hero'
import ThreeScene from './ThreeScene'
import Loader from './Loader'

const App = () => {
  return (
    // No fixed h-screen: the wrapper grows with the hero, so the canvas
    // (absolute inset-0) always matches it, including on phones.
    <div className='relative w-full'>
      <Loader />
      <Hero />
      <ThreeScene />
    </div>
  )
}

export default App