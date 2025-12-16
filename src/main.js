import './style.css'
import { webProjects, mobileProjects } from './data.js'

document.querySelector('#app').innerHTML = `
  <canvas id="gravity-grid"></canvas>
  <div class="glow-blob glow-1"></div>
  <div class="glow-blob glow-2"></div>
  
  <header id="header">
    <div class="container">
      <nav>
        <div class="logo">zakkyna<span style="color:var(--primary-accent)">.github.io</span></div>
        <div class="nav-links">
          <a href="#web">Web</a>
          <a href="#mobile">Mobile</a>
          <a href="#contact">Contact</a>
          <button id="theme-toggle" aria-label="Toggle Theme">☀️</button>
        </div>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero" id="hero-section">
      <div class="container hero-content reveal">
        <p class="tagline" style="color:var(--primary-accent); margin-bottom:1rem; font-weight:600;">Hello, I am a</p>
        <h1 class="animate-text">Passionate <span class="gradient-text">Software Engineer</span></h1>
        <div class="typing-container">
            <p style="font-size: 1.5rem; color: var(--text-muted);">styling the future of mobile & web.</p>
        </div>
        <p style="margin-top: 2rem; margin-bottom: 3rem;">Committed to lifelong learning and building elegant, high-performance solutions for complex problems.</p>
        <a href="#web" class="btn">View My Work</a>
      </div>
    </section>

    <section id="web">
      <div class="container">
        <h2 class="section-title reveal">Web Projects</h2>
        <div class="projects-grid" id="web-projects"></div>
      </div>
    </section>

    <section id="mobile">
      <div class="container">
        <h2 class="section-title reveal">Mobile Projects</h2>
        <div class="projects-grid" id="mobile-projects"></div>
      </div>
    </section>

    <section id="contact">
      <div class="container reveal">
        <div class="glass" style="padding:4rem; text-align:center;">
          <h2 class="section-title" style="margin-bottom:1.5rem;">Let's Connect</h2>
          <p style="color:var(--text-muted); margin-bottom: 2.5rem; max-width:600px; margin-left:auto; margin-right:auto;">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <a href="mailto:contact@zakkyna.github.io" class="btn">Get in Touch</a>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <p>&copy; ${new Date().getFullYear()} Zakkyna. All rights reserved.</p>
    </div>
  </footer>

  <!-- Image Modal -->
  <div id="image-modal" class="image-modal">
    <span class="modal-close">&times;</span>
    <img src="" alt="Preview">
  </div>
`

// Render Project Cards with Images
const createCard = (project) => `
  <article class="glass project-card reveal">
    <div class="card-image">
      <img src="${project.image}" alt="${project.title} Preview" loading="lazy" onError="this.style.display='none'" />
    </div>
    <div class="card-content">
      <div class="project-tags">
        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
      ${project.link && project.link !== '#'
    ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">View Project &rarr;</a>`
    : ``
  }
    </div>
  </article>
`

document.getElementById('web-projects').innerHTML = webProjects.map(createCard).join('')
document.getElementById('mobile-projects').innerHTML = mobileProjects.map(createCard).join('')

// Header Scroll Effect
window.addEventListener('scroll', () => {
  const header = document.getElementById('header')
  if (window.scrollY > 50) {
    header.classList.add('scrolled')
  } else {
    header.classList.remove('scrolled')
  }
})

// Text Scramble initialization code was here... (end of file)

// Start shortly after load
// setTimeout(next, 500) // Assuming 'next' is defined elsewhere or this line is a placeholder

// Modal Logic
const modal = document.getElementById('image-modal')
const modalImg = modal.querySelector('img')
const closeBtn = modal.querySelector('.modal-close')

// Close Modal
const closeModal = () => {
  modal.classList.remove('active')
}

closeBtn.addEventListener('click', closeModal)
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal()
})

// Add Click Event to Images
// We need to do this AFTER the grid is rendered


document.querySelectorAll('.card-image').forEach(container => {
  container.addEventListener('click', () => {
    const img = container.querySelector('img')
    if (img) {
      modalImg.src = img.src
      modal.classList.add('active')
    }
  })
})

// Scroll Reveal Observer
const revealElements = document.querySelectorAll('.reveal')

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active')
      // Optional: stop observing once revealed
      revealObserver.unobserve(entry.target)
    }
  })
}, {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
})

revealElements.forEach(el => revealObserver.observe(el))

// --- 3D Tilt & Spotlight Effect ---
class TiltCard {
  constructor(el) {
    this.el = el
    this.handleMove = this.handleMove.bind(this)
    this.handleLeave = this.handleLeave.bind(this)
    this.el.addEventListener('mousemove', this.handleMove)
    this.el.addEventListener('mouseleave', this.handleLeave)
  }

  handleMove(e) {
    const rect = this.el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Spotlight position
    this.el.style.setProperty('--mouse-x', `${x}px`)
    this.el.style.setProperty('--mouse-y', `${y}px`)

    // Tilt math
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -5 // Max 5deg tilt
    const rotateY = ((x - centerX) / centerX) * 5

    this.el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
  }

  handleLeave() {
    this.el.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`
  }
}

// Initialize Tilt on all cards
document.querySelectorAll('.project-card').forEach(card => new TiltCard(card))

// --- Theme Toggler ---
const themeToggleBtn = document.getElementById('theme-toggle')
const body = document.body

// Check Local Storage
const currentTheme = localStorage.getItem('theme')
if (currentTheme === 'light') {
  body.classList.add('light-mode')
  themeToggleBtn.innerHTML = '🌙'
}

themeToggleBtn.addEventListener('click', () => {
  body.classList.toggle('light-mode')

  if (body.classList.contains('light-mode')) {
    localStorage.setItem('theme', 'light')
    themeToggleBtn.innerHTML = '🌙'
  } else {
    localStorage.setItem('theme', 'dark')
    themeToggleBtn.innerHTML = '☀️'
  }
})

// --- Cosmic Dust (Interactive Constellations) ---
class CosmicDust {
  constructor() {
    this.canvas = document.getElementById('gravity-grid')
    this.ctx = this.canvas.getContext('2d')
    this.width = window.innerWidth
    this.height = window.innerHeight
    this.canvas.width = this.width
    this.canvas.height = this.height

    this.particles = []
    this.shootingStars = []
    this.mouse = { x: -1000, y: -1000 } // Start off-screen

    this.initParticles()
    this.addListeners()
    this.animate()
  }

  initParticles() {
    this.particles = []
    this.smokeParticles = [] // New Nebula/Smoke layer

    // 1. Stars (Flow Field)
    const particleCount = Math.min(100, (this.width * this.height) / 10000)
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: 0,
        vy: 0,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.4 + 0.1
      })
    }

    // 2. Smoke/Nebula Clouds
    const smokeCount = 15 // Increased count
    for (let i = 0; i < smokeCount; i++) {
      this.smokeParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 300 + 200, // Very large
        vx: (Math.random() - 0.5) * 0.15, // Ultra slow drift
        vy: (Math.random() - 0.5) * 0.15,
        hue: Math.random() < 0.5 ? 200 : 280, // Blue or Purple range
        alpha: Math.random() * 0.2 + 0.1 // Much more visible (was 0.02-0.1)
      })
    }

    this.time = 0
  }

  // ... (listeners remain unchanged)
  addListeners() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX
      this.mouse.y = e.clientY
    })

    window.addEventListener('resize', () => {
      this.width = window.innerWidth
      this.height = window.innerHeight
      this.canvas.width = this.width
      this.canvas.height = this.height
      this.initParticles()
    })
  }

  createShootingStar() {
    if (Math.random() < 0.015) {
      this.shootingStars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.5,
        vx: (Math.random() * 10 + 5) * (Math.random() < 0.5 ? 1 : -1),
        vy: Math.random() * 5 + 2,
        length: Math.random() * 50 + 50,
        opacity: 0.8
      })
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height)
    this.time += 0.002

    const isLightMode = document.body.classList.contains('light-mode')
    const starColor = isLightMode ? '0, 0, 0' : '255, 255, 255'
    const lineColor = isLightMode ? '0, 0, 0' : '255, 255, 255'
    const accentColor = isLightMode ? '0, 119, 255' : '0, 243, 255'

    // 1. Draw Smoke/Nebula (Background Layer)
    // Blend mode for smoother smoke overlapping
    this.ctx.globalCompositeOperation = isLightMode ? 'multiply' : 'screen'

    this.smokeParticles.forEach(s => {
      s.x += s.vx
      s.y += s.vy

      // Wrap
      if (s.x < -s.radius) s.x = this.width + s.radius
      if (s.x > this.width + s.radius) s.x = -s.radius
      if (s.y < -s.radius) s.y = this.height + s.radius
      if (s.y > this.height + s.radius) s.y = -s.radius

      // Draw Gradient Blob
      const gradient = this.ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius)
      if (isLightMode) {
        // Light Mode: Subtle Gray/Blue clouds
        gradient.addColorStop(0, `hsla(${s.hue}, 60%, 80%, ${s.alpha})`)
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
      } else {
        // Dark Mode: Glowing Nebula clouds
        gradient.addColorStop(0, `hsla(${s.hue}, 80%, 60%, ${s.alpha})`)
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      }

      this.ctx.fillStyle = gradient
      this.ctx.beginPath()
      this.ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2)
      this.ctx.fill()
    })

    // Reset Composite for Stars
    this.ctx.globalCompositeOperation = 'source-over'

    // 2. Draw Stars (Flow Field)
    this.particles.forEach(p => {
      // Flow Field Calculation
      const angle = (Math.cos(p.x * 0.003 + this.time) + Math.sin(p.y * 0.003 + this.time)) * Math.PI

      p.vx = Math.cos(angle) * p.speed
      p.vy = Math.sin(angle) * p.speed

      p.x += p.vx
      p.y += p.vy

      // Wrap
      if (p.x < -20) p.x = this.width + 20
      if (p.x > this.width + 20) p.x = -20
      if (p.y < -20) p.y = this.height + 20
      if (p.y > this.height + 20) p.y = -20

      // Draw Star
      this.ctx.beginPath()
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      this.ctx.fillStyle = `rgba(${starColor}, ${p.alpha})`
      this.ctx.fill()

      // Interaction
      const dx = this.mouse.x - p.x
      const dy = this.mouse.y - p.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < 180) {
        this.ctx.beginPath()
        this.ctx.moveTo(p.x, p.y)
        this.ctx.lineTo(this.mouse.x, this.mouse.y)
        const opacity = 1 - (dist / 180)
        this.ctx.strokeStyle = `rgba(${accentColor}, ${opacity * 0.8})`
        this.ctx.lineWidth = 1
        this.ctx.stroke()
      }
    })

    // 3. Connect Stars
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < Math.min(i + 15, this.particles.length); j++) {
        const p1 = this.particles[i]
        const p2 = this.particles[j]
        const dx = p1.x - p2.x
        const dy = p1.y - p2.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < 110) {
          this.ctx.beginPath()
          this.ctx.moveTo(p1.x, p1.y)
          this.ctx.lineTo(p2.x, p2.y)
          const opacity = 1 - (dist / 110)
          this.ctx.strokeStyle = `rgba(${lineColor}, ${opacity * 0.2})`
          this.ctx.lineWidth = 0.5
          this.ctx.stroke()
        }
      }
    }

    // 4. Shooting Stars
    this.createShootingStar()
    this.shootingStars = this.shootingStars.filter(s => s.opacity > 0)

    this.shootingStars.forEach(s => {
      s.x += s.vx
      s.y += s.vy
      s.opacity -= 0.02

      this.ctx.beginPath()
      this.ctx.moveTo(s.x, s.y)
      this.ctx.lineTo(s.x - s.vx * 2, s.y - s.vy * 2) // Trail
      this.ctx.strokeStyle = `rgba(${starColor}, ${s.opacity})`
      this.ctx.lineWidth = 2
      this.ctx.stroke()

      // Glow head
      this.ctx.beginPath()
      this.ctx.arc(s.x, s.y, 2, 0, Math.PI * 2)
      this.ctx.fillStyle = `rgba(${accentColor}, ${s.opacity})`
      this.ctx.shadowBlur = 10
      this.ctx.shadowColor = `rgb(${accentColor})`
      this.ctx.fill()
      this.ctx.shadowBlur = 0
    })

    requestAnimationFrame(this.animate.bind(this))
  }
}


// Start Cosmic Dust
if (document.getElementById('gravity-grid')) {
  new CosmicDust()
}
