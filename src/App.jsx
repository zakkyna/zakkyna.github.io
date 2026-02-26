import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, ExternalLink, Code2, Smartphone, Monitor, Sun, Moon, Menu, X, ZoomIn } from 'lucide-react';

// Project Data
const webProjects = [
  {
    title: "Wartiket",
    desc: "A comprehensive ticketing platform for creating and managing events seamlessly.",
    tech: ["Web", "Tickets", "Dashboard"],
    link: "#",
    image: "/img/wartiket_user-1.png"
  },
  {
    title: "Senayan Inovasi Digital",
    desc: "Modern corporate website showcasing digital transformation services.",
    tech: ["Web", "Corporate", "Landing Page"],
    link: "https://senayaninovasidigital.com",
    image: "/img/senayan_web.png"
  },
  {
    title: "Hotspot Monitoring",
    desc: "Real-time IoT dashboard for monitoring network status and analytics.",
    tech: ["Web", "IoT", "Monitoring"],
    link: "https://hotspot-monitoring.web.app",
    image: "/img/hotspot.png"
  }
];

const mobileProjects = [
  {
    title: "Edunav",
    desc: "Educational navigation platform helping students find their career path.",
    tech: ["Mobile", "Education", "Cross-Platform"],
    image: "/img/edunav_student.png"
  },
  {
    title: "Super App BGN",
    desc: "Integrated ecosystem application consolidating multiple BGN services.",
    tech: ["Mobile", "Super App", "Utility"],
    image: "/images/mobile-clean.png"
  },
  {
    title: "Telekomedika Mobile",
    desc: "Healthcare companion app for booking doctors and telemedicine.",
    tech: ["Mobile", "Health", "Telemed"],
    image: "/images/mobile-modern.png"
  },
  {
    title: "Volta Mobile",
    description: "Smart companion app for electric vehicle owners including tracking and battery swap.",
    tags: ["Mobile", "EV", "IoT"],
    image: "/img/volta_home.png"
  },
  {
    title: "Semolis",
    desc: "Rent an electric motorbike with tracking and booking features.",
    tech: ["Mobile", "Rental", "Motorbike"],
    image: "/img/semolis.png"
  },
  {
    title: "ReCharge",
    desc: "Power bank rental service app with map integration and QR payments.",
    tech: ["Mobile", "Rental", "Map"],
    image: "/img/recharge.png"
  },
  {
    title: "SGB Mobile",
    desc: "Battery exchange system for electric vehicle owners.",
    tech: ["Mobile", "Battery", "Exchange"],
    image: "/img/sgb_mobile.png"
  },
  {
    title: "Digiresto IOS",
    desc: "Premium food ordering experience for iOS users with Apple Pay integration.",
    tech: ["Mobile", "Food", "iOS"],
    image: "/images/mobile-modern.png"
  },
  {
    title: "Latihan.id",
    desc: "Secure online learning platform for education schools.",
    tech: ["Mobile", "Education", "Training"],
    image: "/img/latihan_id.png"
  }
];

// Cosmic Dust Background Component
function CosmicDust() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    canvas.width = width;
    canvas.height = height;

    let particles = [];
    let time = 0;
    let mouse = { x: -1000, y: -1000 };

    const initParticles = () => {
      particles = [];
      const count = Math.min(100, (width * height) / 10000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0, vy: 0,
          size: Math.random() * 2 + 0.5,
          alpha: Math.random() * 0.5 + 0.1,
          speed: Math.random() * 0.4 + 0.1
        });
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    initParticles();

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.002;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; // Star color (assuming dark mode default)
      
      particles.forEach(p => {
        const angle = (Math.cos(p.x * 0.003 + time) + Math.sin(p.y * 0.003 + time)) * Math.PI;
        p.vx = Math.cos(angle) * p.speed;
        p.vy = Math.sin(angle) * p.speed;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        // Mouse interaction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${1 - dist / 150})`; // Cyan accent
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;

      // Connect stars
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < Math.min(i + 15, particles.length); j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
}

// 3D Tilt Card Component
function ProjectCard({ project, icon: Icon, onImageClick }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-colors shadow-xl flex flex-col h-full"
    >
      <div 
        className="h-48 overflow-hidden relative cursor-zoom-in"
        onClick={() => onImageClick(project.image)}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div className="absolute top-4 right-4 z-20 bg-slate-900/80 p-2 rounded-full backdrop-blur-md shadow-lg">
          <Icon className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none">
          <div className="bg-black/50 p-3 rounded-full backdrop-blur-sm">
            <ZoomIn className="w-8 h-8 text-white" />
          </div>
        </div>
      </div>
      
      <div className="p-6 relative z-20 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
        <p className="text-slate-400 text-sm mb-4 line-clamp-3 flex-1">{project.desc || project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {(project.tech || project.tags || []).map((t, i) => (
            <span key={i} className="px-2 py-1 text-xs font-medium bg-slate-800/80 text-cyan-300 rounded border border-slate-700/50">
              {t}
            </span>
          ))}
        </div>

        {project.link && project.link !== "#" && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm text-cyan-400 hover:text-cyan-300 font-medium mt-auto">
            View Project <ExternalLink className="w-3 h-3 ml-1" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <CosmicDust />
      
      {/* Navbar */}
      <nav className="fixed w-full z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tight"
          >
            zakkyna<span className="text-cyan-400">.github.io</span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#web" className="hover:text-cyan-400 transition-colors">Web</a>
            <a href="#mobile" className="hover:text-cyan-400 transition-colors">Mobile</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            <a href="https://github.com/zakkyna" target="_blank" className="p-2 hover:bg-slate-800 rounded-full transition-colors"><Github className="w-5 h-5"/></a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-slate-400 hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4 text-slate-300">
                <a href="#web" onClick={() => setIsMenuOpen(false)}>Web Projects</a>
                <a href="#mobile" onClick={() => setIsMenuOpen(false)}>Mobile Projects</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 flex flex-col items-center justify-center text-center min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-semibold tracking-wide uppercase">
            Hello, I am a
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Passionate <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Software Engineer</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12">
            Styling the future of mobile & web. Committed to lifelong learning and building elegant solutions.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#web" className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-full border border-slate-700 transition-all">
              Contact Me
            </a>
          </div>
        </motion.div>
      </section>

      {/* Web Projects */}
      <section id="web" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <div className="h-px bg-slate-800 flex-1"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-center">Web Projects</h2>
            <div className="h-px bg-slate-800 flex-1"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webProjects.map((project, idx) => (
              <ProjectCard key={idx} project={project} icon={Monitor} onImageClick={setSelectedImage} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Projects */}
      <section id="mobile" className="py-24 relative z-10 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <div className="h-px bg-slate-800 flex-1"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-center">Mobile Projects</h2>
            <div className="h-px bg-slate-800 flex-1"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileProjects.map((project, idx) => (
              <ProjectCard key={idx} project={project} icon={Smartphone} onImageClick={setSelectedImage} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-12 rounded-3xl text-center shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>
            <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            <a href="https://www.linkedin.com/in/zakky-nur-ali" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 hover:bg-cyan-50 font-bold rounded-full transition-all text-lg">
              <Linkedin className="w-5 h-5" /> Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-600 text-sm relative z-10">
        <p>© 2026 Zakkyna. All rights reserved.</p>
      </footer>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image itself
              className="relative max-w-5xl w-full max-h-[90vh] bg-slate-900 rounded-lg overflow-hidden shadow-2xl border border-slate-700"
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <img 
                src={selectedImage} 
                alt="Preview" 
                className="w-full h-full object-contain max-h-[85vh] bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
