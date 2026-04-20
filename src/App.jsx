import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx' 
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'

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