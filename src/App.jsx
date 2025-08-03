// src/App.jsx
import { motion } from "framer-motion"
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechGrid from './components/TechGrid'
import Services from './components/Services'
import About from './components/About'
import Portfolio from './components/Portfolio' // New component
import Testimonials from './components/Testimonials' // New component
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingParticles from './components/FloatingParticles' // Enhanced particles

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 overflow-x-hidden">
      <FloatingParticles density={80} colors={['#f59e0b', '#ec4899', '#8b5cf6']} />
      <Navbar />
      <Hero />
      <TechGrid />
      <Services />
      <About />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App