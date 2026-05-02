import React, { useState, useEffect, useRef } from 'react';
import { 
  BrainCircuit, 
  Code2, 
  LineChart, 
  Globe2, 
  Terminal, 
  Cpu, 
  Menu, 
  X, 
  Mail, 
  MapPin, 
  Linkedin, 
  Github, 
  ArrowRight,
  CheckCircle2,
  Shield
} from 'lucide-react';

// Custom SVG Logo - The "Low-Poly 3D Fox"
// Built using a geometric mesh to symbolize data nodes, rendering a solid, unmistakable Fox.
const Logo = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g className="transition-transform duration-500 origin-center group-hover:scale-110 drop-shadow-md group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
      {/* Left Ear Outer */}
      <polygon points="20,10 0,50 35,40" fill="#4f46e5" /> {/* Indigo 600 */}
      {/* Right Ear Outer */}
      <polygon points="80,10 100,50 65,40" fill="#312e81" /> {/* Indigo 900 (Shadow) */}

      {/* Left Ear Inner / Top Head */}
      <polygon points="20,10 35,40 50,25" fill="#818cf8" /> {/* Indigo 400 */}
      {/* Right Ear Inner / Top Head */}
      <polygon points="80,10 65,40 50,25" fill="#4f46e5" /> {/* Indigo 600 */}

      {/* Left Cheek */}
      <polygon points="0,50 35,40 50,95" fill="#22d3ee" /> {/* Cyan 400 */}
      {/* Right Cheek */}
      <polygon points="100,50 65,40 50,95" fill="#0891b2" /> {/* Cyan 600 (Shadow) */}

      {/* Left Snout Bridge (Highlight) */}
      <polygon points="35,40 50,25 50,95" fill="#e0e7ff" /> {/* Indigo 100 (Bright white/blue) */}
      {/* Right Snout Bridge */}
      <polygon points="65,40 50,25 50,95" fill="#a5b4fc" /> {/* Indigo 300 */}

      {/* Nose */}
      <polygon points="43,83 57,83 50,95" fill="#020617" /> {/* Slate 950 */}
    </g>
  </svg>
);

const techStackLogos = [
  { name: "C++", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "R", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/r/r-original.svg" },
  { name: "Docker", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Podman", src: "https://cdn.simpleicons.org/podman/892CA0" },
  { name: "Google Cloud", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
  { name: "Azure", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
  { name: "GitHub Actions", src: "https://cdn.simpleicons.org/githubactions/2088FF" },
  { name: "Slurm HPC", src: "https://slurm.schedmd.com/slurm_logo.png" },
  { name: "Shiny", src: "https://raw.githubusercontent.com/rstudio/hex-stickers/master/PNG/shiny.png" },
  { name: "Streamlit", src: "https://cdn.simpleicons.org/streamlit/FF4B4B" },
  { name: "Ollama", src: "https://cdn.simpleicons.org/ollama/000000" } 
];

// Soft, dynamic network canvas animation
const NetworkAnimation = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    const init = () => {
      // Fit to the parent container
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      
      particles = [];
      // Adjust density based on screen size
      const numParticles = Math.floor((canvas.width * canvas.height) / 8000); 
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5, // Soft, slow velocity
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          color: Math.random() > 0.5 ? '#22d3ee' : '#6366f1' // Cyan & Indigo nodes
        });
      }
    };

    window.addEventListener('resize', init);
    init();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Soft bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Connect nodes when they are close
        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            // Opacity fades as nodes get further apart
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.4 - dist / 275})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-70" />;
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center cursor-pointer group" onClick={() => scrollToSection('home')}>
              <Logo className="w-10 h-10" />
              <span className="ml-3 font-bold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                Vega Yon Analytics
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors">About</button>
              <button onClick={() => scrollToSection('audience')} className="text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors">Who We Help</button>
              <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors">Services</button>
              <button onClick={() => scrollToSection('case-studies')} className="text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors">Case Studies</button>
              <button onClick={() => scrollToSection('contact')} className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-indigo-500 transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)]">
                Book a Call
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-400 hover:text-white">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-1 shadow-2xl">
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-md">About</button>
            <button onClick={() => scrollToSection('audience')} className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-md">Who We Help</button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-md">Services</button>
            <button onClick={() => scrollToSection('case-studies')} className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-md">Case Studies</button>
            <button onClick={() => scrollToSection('experience')} className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-md">Experience</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-center mt-4 bg-indigo-600 text-white px-5 py-3 rounded-md text-base font-medium hover:bg-indigo-500">Book a Call</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center relative">
        {/* Glow Effects */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="lg:w-3/5 lg:pr-12 text-center lg:text-left relative z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-sm font-semibold tracking-wide mb-6 border border-indigo-500/20">
            <BrainCircuit className="w-4 h-4 mr-2" />
            Bespoke Data Science & AI Consulting
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Solve Your Hardest Data <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">
              Bottlenecks with Custom AI-Powered Engineering
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Are off-the-shelf tools failing your unique workflows? We combine deep analytics, high-performance computing, and AI to engineer scalable pipelines and simulations tailored to your most complex enterprise challenges.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
            <button onClick={() => scrollToSection('contact')} className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-500 transition-all flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]">
              Book a Discovery Call
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            <button onClick={() => scrollToSection('case-studies')} className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all border border-slate-700 flex items-center justify-center hover:border-slate-600">
              View Case Studies
            </button>
          </div>
        </div>
        
        {/* Hero Graphic / Abstract Representation */}
        <div className="hidden lg:block lg:w-2/5 relative mt-12 lg:mt-0 z-10">
          <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl shadow-black">
            <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <Code2 className="text-slate-500 w-5 h-5" />
            </div>
            <div className="space-y-4 font-mono text-sm">
              <div className="flex"><span className="text-slate-600 mr-4">1</span><span className="text-indigo-400">import</span>&nbsp;<span className="text-slate-200">analytics</span></div>
              <div className="flex"><span className="text-slate-600 mr-4">2</span><span className="text-indigo-400">import</span>&nbsp;<span className="text-slate-200">ai_agents</span></div>
              <div className="flex"><span className="text-slate-600 mr-4">3</span></div>
              <div className="flex"><span className="text-slate-600 mr-4">4</span><span className="text-cyan-400">const</span>&nbsp;<span className="text-slate-200">solution</span>&nbsp;<span className="text-indigo-400">=</span>&nbsp;<span className="text-emerald-400">analytics.build</span><span className="text-slate-300">(&#123;</span></div>
              <div className="flex"><span className="text-slate-600 mr-4">5</span>&nbsp;&nbsp;<span className="text-slate-400">client:</span>&nbsp;<span className="text-amber-300">'Your Company'</span>,</div>
              <div className="flex"><span className="text-slate-600 mr-4">6</span>&nbsp;&nbsp;<span className="text-slate-400">performance:</span>&nbsp;<span className="text-amber-300">'High'</span>,</div>
              <div className="flex"><span className="text-slate-600 mr-4">7</span>&nbsp;&nbsp;<span className="text-slate-400">delivery:</span>&nbsp;<span className="text-amber-300">'Rapid'</span></div>
              <div className="flex"><span className="text-slate-600 mr-4">8</span><span className="text-slate-300">&#125;)</span>;</div>
              <div className="flex"><span className="text-slate-600 mr-4">9</span></div>
              <div className="flex"><span className="text-slate-600 mr-4">10</span><span className="text-emerald-400">solution.deploy</span><span className="text-slate-300">();</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Banner - Infinite Carousel */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scrolling-logos {
          animation: scroll 30s linear infinite;
        }
        .animate-scrolling-logos:hover {
          animation-play-state: paused;
        }
      `}</style>
      <section className="py-10 border-y border-slate-800 bg-slate-950/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative mb-6">
          <p className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest">Powered by Enterprise-Grade Technology</p>
        </div>
        
        <div className="relative flex overflow-hidden group/carousel">
          {/* Dark Fading Edges */}
          <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-32 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-32 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none"></div>

          <div className="flex w-max animate-scrolling-logos items-center">
            {[...techStackLogos, ...techStackLogos].map((tech, idx) => (
              <div key={idx} className="group flex flex-col items-center justify-center w-32 sm:w-40 flex-shrink-0 cursor-pointer relative py-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-slate-50 rounded-xl p-3 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 shadow-lg shadow-black/50 border border-slate-700 group-hover:border-indigo-400 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                  <img 
                    src={tech.src} 
                    alt={`${tech.name} logo`} 
                    className="max-w-full max-h-full object-contain transition-transform duration-300"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = `https://ui-avatars.com/api/?name=${tech.name}&background=random&color=fff&font-size=0.33`;
                    }}
                  />
                </div>
                <span className="text-[11px] font-semibold text-cyan-400 mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 absolute bottom-0 whitespace-nowrap translate-y-2 group-hover:translate-y-0">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Help Section */}
      <section id="audience" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-3">Who We Partner With</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">Engineered for Technical Leaders</h3>
            <p className="text-lg text-slate-400">
              We bridge the gap between deep scientific research and scalable enterprise software. If you are a decision-maker tackling complex technical hurdles, we are your specialized strike team.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-slate-950 p-8 rounded-2xl shadow-xl border border-slate-800 hover:border-indigo-500/50 transition-colors group">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-6 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                <Cpu className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">CTOs & VPs of Engineering</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Struggling to scale legacy pipelines or implement High-Performance Computing? We engineer robust C++/Python architectures and containerized DevOps workflows (Docker/GitHub Actions) that eliminate processing bottlenecks.
              </p>
            </div>

            <div className="bg-slate-950 p-8 rounded-2xl shadow-xl border border-slate-800 hover:border-cyan-500/50 transition-colors group">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-6 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                <Globe2 className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Public Health & Govt Leaders</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Need to model complex policies or rapid epidemic scenarios? We build scientifically rigorous Agent-Based Models and large-scale simulations trusted by federal agencies to drive high-stakes policy decisions.
              </p>
            </div>

            <div className="bg-slate-950 p-8 rounded-2xl shadow-xl border border-slate-800 hover:border-emerald-500/50 transition-colors group">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-6 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Data Science Directors</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Are off-the-shelf AI tools failing your specialized use cases? We deploy bespoke ML pipelines, mechanistic machine learning models, and local LLM workflows (Ollama) tailored exactly to your proprietary data domain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Perspective / About Section */}
      <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-3">About The Founder</h2>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">A Multidisciplinary Approach to Data</h3>
              <p className="text-slate-400 text-lg mb-6 leading-relaxed">
                Founded by <strong>George G. Vega Yon, Ph.D.</strong>, Vega Yon Analytics brings over 15 years of experience in high-performance computing, large-scale simulations, and AI-driven engineering.
              </p>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Our distinct advantage lies in a broad, multidisciplinary foundation. With formal training spanning <strong className="text-slate-200">Business Management, Economics, Public Policy, Statistics, and AI</strong>, we don't just write code—we understand the structural, economic, and strategic implications of the software we build for your organization.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "15+ Years Experience",
                  "1M+ Open Source Downloads",
                  "Cross-Domain Expertise",
                  "Rapid, High-Quality Delivery"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center text-slate-300 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
               <div className="absolute inset-0 bg-indigo-600 rounded-3xl transform translate-x-4 translate-y-4 opacity-30"></div>
               
               {/* Dynamic Particle Network Container */}
               <div className="relative h-[200px] w-full bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl shadow-black overflow-hidden flex items-center justify-center group">
                 {/* Soft Background Gradient & Glow */}
                 <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-950 z-0"></div>
                 <div className="absolute w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] group-hover:bg-cyan-500/20 transition-colors duration-700 z-0"></div>

                 {/* Soft Canvas Animation */}
                 <NetworkAnimation />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-3">Our Expertise</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">Tailored Solutions for Complex Challenges</h3>
            <p className="text-lg text-slate-400">
              We specialize in creating personalized, tailored software and analytic tools using the latest advancements in data science, ML, and AI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-slate-950 p-8 rounded-2xl shadow-lg border border-slate-800 hover:-translate-y-1 hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center mb-6 text-cyan-400 group-hover:border-cyan-500/50 transition-colors">
                <Terminal className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Custom Software & Tools</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Development of high-performant, production-ready software packages (R/Python/C++) and bespoke analytic tools designed specifically for your stakeholders.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-slate-950 p-8 rounded-2xl shadow-lg border border-slate-800 hover:-translate-y-1 hover:border-indigo-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center mb-6 text-indigo-400 group-hover:border-indigo-500/50 transition-colors">
                <BrainCircuit className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">AI Agents & Machine Learning</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Integration of emerging AI-driven approaches, creating intelligent agents and machine learning pipelines that automate workflows and generate insights.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-slate-950 p-8 rounded-2xl shadow-lg border border-slate-800 hover:-translate-y-1 hover:border-emerald-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center mb-6 text-emerald-400 group-hover:border-emerald-500/50 transition-colors">
                <Cpu className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">HPC & Simulations</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Design of large-scale simulations, network modeling, and scalable cloud/HPC workflows tailored for intensive computational demands.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-slate-950 p-8 rounded-2xl shadow-lg border border-slate-800 hover:-translate-y-1 hover:border-purple-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center mb-6 text-purple-400 group-hover:border-purple-500/50 transition-colors">
                <Globe2 className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Strategic Consulting</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Expert advisory for academic groups, federal agencies, and private companies on advanced analytics, modeling, and software infrastructure.
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-slate-950 p-8 rounded-2xl shadow-lg border border-slate-800 hover:-translate-y-1 hover:border-sky-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center mb-6 text-sky-400 group-hover:border-sky-500/50 transition-colors">
                <LineChart className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Data Pipelines & CI/CD</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                Deployment of robust software engineering infrastructure, including containerized workflows, reproducible environments, and scalable data pipelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies & Impact Section */}
      <section id="case-studies" className="py-24 bg-slate-950 border-t border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-3">Proven Results</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">Real-World Impact & Case Studies</h3>
            <p className="text-lg text-slate-400">
              We deliver tangible outcomes for high-stakes environments, from predicting network failures in global mines to modeling public health responses for major world events.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Case Study 1 */}
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 relative overflow-hidden group hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all">
              <div className="absolute -top-10 -right-10 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <Globe2 className="w-64 h-64 text-cyan-400" />
              </div>
              <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider rounded-full mb-4">Public Health & Defense</span>
              <h4 className="text-xl font-bold text-white mb-3">Simulating Measles Outbreaks for FIFA 2026</h4>
              <p className="text-slate-400 mb-6 leading-relaxed relative z-10 text-sm">
                Partnered with US public health agencies to run advanced Agent-Based Modeling (ABM) "what-if" scenarios across major metropolitan host cities, ensuring robust outbreak preparedness ahead of the World Cup.
              </p>
              <a href="https://github.com/EpiForeSITE/idcup/" target="_blank" rel="noreferrer" className="inline-flex items-center text-cyan-400 font-semibold hover:text-cyan-300 relative z-10">
                View Repository <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            {/* Case Study 2 */}
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 relative overflow-hidden group hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)] transition-all">
              <div className="absolute -top-10 -right-10 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <LineChart className="w-64 h-64 text-indigo-400" />
              </div>
              <span className="inline-block px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider rounded-full mb-4">Research & Science</span>
              <h4 className="text-xl font-bold text-white mb-3">Computational Methods & Network Science</h4>
              <p className="text-slate-400 mb-6 leading-relaxed relative z-10 text-sm">
                Published extensively in top-tier journals on topics ranging from exponential random graph models to mechanistic machine learning. Developed novel statistical methods for integrating multi-omic data and modeling complex systems.
              </p>
              <a href="https://scholar.google.com/citations?hl=en&user=34E1yTAAAAAJ" target="_blank" rel="noreferrer" className="inline-flex items-center text-indigo-400 font-semibold hover:text-indigo-300 relative z-10">
                View Google Scholar <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            {/* Case Study 3 */}
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 relative overflow-hidden group hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] transition-all">
              <div className="absolute -top-10 -right-10 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <Shield className="w-64 h-64 text-emerald-400" />
              </div>
              <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider rounded-full mb-4">Policy & Regulation</span>
              <h4 className="text-xl font-bold text-white mb-3">Algorithmic Fraud & Policy Simulation</h4>
              <p className="text-slate-400 mb-6 leading-relaxed relative z-10 text-sm">
                Engineered outlier detection models for government regulators in the casino industry, and designed complex agent-based simulations to estimate unemployment insurance usage for the Chilean government.
              </p>
              <a href="https://ideas.repec.org/p/sdp/sdpwps/56.html" target="_blank" rel="noreferrer" className="inline-flex items-center text-emerald-400 font-semibold hover:text-emerald-300 relative z-10">
                Read Publication <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Experience Section */}
      <section id="experience" className="py-24 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">Trusted Across Sectors & Academia</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                We have a proven track record of leading technical teams and delivering solutions for top-tier organizations. From building epidemic models for federal agencies to actively training the next generation of data scientists.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-2 border-indigo-500 pl-6 py-1">
                  <h4 className="text-xl font-semibold text-white">Government & Defense</h4>
                  <p className="text-slate-400 mt-2 text-sm">Centers for Disease Control and Prevention (CDC), Booz Allen Hamilton</p>
                </div>
                <div className="border-l-2 border-cyan-500 pl-6 py-1">
                  <h4 className="text-xl font-semibold text-white">Expert Training & Mentorship</h4>
                  <p className="text-slate-400 mt-2 text-sm">
                    Trained 500+ data scientists across corporate bootcamps, graduate courses, and specialized workshops. 
                    <a href="https://ggv.cl" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300 ml-1 transition-colors">View academic profile.</a>
                  </p>
                </div>
                <div className="border-l-2 border-emerald-500 pl-6 py-1">
                  <h4 className="text-xl font-semibold text-white">Open Source Ecosystem</h4>
                  <p className="text-slate-400 mt-2 text-sm">Creator of statistical software widely used across industries, with over 1M+ downloads globally.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-colors">
                <div className="text-4xl font-extrabold text-indigo-400 mb-2">15+</div>
                <div className="text-slate-400 font-medium text-sm">Years Experience</div>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-colors">
                <div className="text-4xl font-extrabold text-cyan-400 mb-2">1M+</div>
                <div className="text-slate-400 font-medium text-sm">Software Downloads</div>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-colors">
                <div className="text-4xl font-extrabold text-emerald-400 mb-2">500+</div>
                <div className="text-slate-400 font-medium text-sm">Data Scientists Trained</div>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/30 transition-colors">
                <div className="text-4xl font-extrabold text-purple-400 mb-2">AI</div>
                <div className="text-slate-400 font-medium text-sm">Driven Engineering</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-950 relative border-t border-slate-800">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Eliminate Your Data Bottlenecks?</h2>
            <p className="text-lg text-slate-400">
              Stop settling for off-the-shelf tools that don't fit your enterprise. Book a discovery call to discuss how custom AI, simulations, or specialized data pipelines can solve your hardest challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <a href="mailto:george@vyanalytics.io" className="flex flex-col items-center p-8 bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all border border-slate-800 hover:border-indigo-500/50 group text-center hover:shadow-[0_0_30px_rgba(79,70,229,0.15)]">
              <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center shadow-sm text-indigo-400 group-hover:scale-110 group-hover:text-cyan-400 transition-all mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white mb-2">Email</h4>
              <p className="text-slate-400 text-sm">george@vyanalytics.io</p>
            </a>

            <a href="https://www.linkedin.com/in/georgevegayon/" target="_blank" rel="noreferrer" className="flex flex-col items-center p-8 bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all border border-slate-800 hover:border-indigo-500/50 group text-center hover:shadow-[0_0_30px_rgba(79,70,229,0.15)]">
              <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center shadow-sm text-indigo-400 group-hover:scale-110 group-hover:text-cyan-400 transition-all mb-4">
                <Linkedin className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white mb-2">LinkedIn</h4>
              <p className="text-slate-400 text-sm">Connect with George</p>
            </a>

            <div className="flex flex-col items-center p-8 bg-slate-900 rounded-2xl border border-slate-800 text-center">
              <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center shadow-sm text-indigo-400 mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white mb-2">Location</h4>
              <p className="text-slate-400 text-sm">Salt Lake County, UT</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-6 md:mb-0">
            <Logo className="w-8 h-8 mr-3 opacity-60" />
            <span className="font-bold text-lg text-slate-300">Vega Yon Analytics, LLC</span>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://ggv.cl" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
              <Globe2 className="w-5 h-5" />
              <span className="sr-only">Personal Website</span>
            </a>
            <a href="https://github.com/gvegayon" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
              <Github className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/georgevegayon" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
              <Linkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center md:text-left">
          <p className="text-slate-600 text-sm">
            &copy; {new Date().getFullYear()} Vega Yon Analytics, LLC. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
