import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero' 
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Contact from './Components/Contact'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </div>
  )
}

export default App