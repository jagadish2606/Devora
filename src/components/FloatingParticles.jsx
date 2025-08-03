import { useEffect, useRef } from 'react'

export default function FloatingParticles({ density = 60, colors = ['#f59e0b', '#ec4899', '#8b5cf6'] }) {
  const canvasRef = useRef(null)
  const mousePos = useRef({ x: null, y: null })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = document.body.scrollHeight
    }
    resizeCanvas()
    
    // Particles array
    const particles = []
    
    // Particle class
    class Particle {
      constructor() {
        this.reset()
        this.baseSize = Math.random() * 3 + 1
      }

      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = this.baseSize
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.speedX = Math.random() * 0.5 - 0.25
        this.speedY = Math.random() * 0.5 - 0.25
        this.distance = 0
      }

      update() {
        // Mouse interaction
        if (mousePos.current.x && mousePos.current.y) {
          const dx = mousePos.current.x - this.x
          const dy = mousePos.current.y - this.y
          this.distance = Math.sqrt(dx * dx + dy * dy)
          
          if (this.distance < 100) {
            this.x -= dx * 0.02
            this.y -= dy * 0.02
          }
        }

        // Movement
        this.x += this.speedX
        this.y += this.speedY
        
        // Reset if out of bounds
        if (this.x < 0 || this.x > canvas.width || 
            this.y < 0 || this.y > canvas.height) {
          this.reset()
        }
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()
      }
    }

    // Initialize particles
    function init() {
      for (let i = 0; i < density; i++) {
        particles.push(new Particle())
      }
    }

    // Animation loop
    let animationFrameId
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      for (let particle of particles) {
        particle.update()
        particle.draw()
      }
      
      animationFrameId = requestAnimationFrame(animate)
    }

    // Mouse movement handler
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    init()
    animate()
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', resizeCanvas)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [density, colors])

  return (
    <canvas 
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-30"
    />
  )
}