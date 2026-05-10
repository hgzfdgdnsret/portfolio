import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="bg-cream min-h-screen text-ink font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="py-10 text-center text-sm text-warm-500 bg-cream border-t border-warm-100">
        <p>© {new Date().getFullYear()} Marin Boulard · Tous droits réservés</p>
      </footer>
    </div>
  )
}

export default App
