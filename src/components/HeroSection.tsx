import { useEffect, useState } from 'react';
import ResumeModal from './ResumeModal';
import HeroStars from './HeroStars';

const pills = ['JAVA', 'C++', 'JAVASCRIPT', 'PYTHON', 'REACT.JS', 'ML/AI'];

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewProjects = () => {
    window.dispatchEvent(new Event('warp-speed'));
    // Delay scroll to let warp animation play
    setTimeout(() => scrollTo('projects'), 1200);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-overlay pt-24 px-4">
      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}

      {/* Star field — hero only */}
      <HeroStars />

      {/* Particles — hero only */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {Array.from({ length: 35 }, (_, i) => ({
          left: `${(i * 37 + 11) % 100}%`,
          bottom: `${(i * 53 + 7) % 100}%`,
          size: `${1 + (i % 2)}px`,
          dur: `${14 + (i % 8) * 2}s`,
          delay: `${-(i * 0.6)}s`,
        })).map((p, i) => (
          <div key={i} className="absolute rounded-full" style={{
            left: p.left, bottom: p.bottom,
            width: p.size, height: p.size,
            background: '#00FFFF',
            animation: `particleFloat ${p.dur} linear ${p.delay} infinite`,
          }} />
        ))}
      </div>

      {/* Slow light lines — hero only */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {[8, 18, 28, 38, 52, 63, 72, 82, 91].map((pct, i) => (
          <div key={pct} className="absolute top-0 bottom-0" style={{
            left: `${pct}%`,
            width: i % 3 === 0 ? '1px' : '0.5px',
            background: 'rgba(0,255,255,0.05)',
          }}>
            <div className="absolute w-full" style={{
              height: '100px',
              background: 'linear-gradient(to bottom, transparent, rgba(0,255,255,0.5), transparent)',
              animation: `lightSlide ${18 + i * 3}s linear ${-(i * 2.5)}s infinite`,
            }} />
          </div>
        ))}
      </div>
      <div className="relative z-10 text-center max-w-5xl mx-auto w-full">
        {/* Profile Photo */}
        <div
          className={`flex justify-center mb-6 sm:mb-10 transition-all duration-700 delay-100 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="relative flex items-center justify-center">
            {/* Ambient glow behind photo */}
            <div className="absolute rounded-full pointer-events-none" style={{
              width: '500px', height: '500px',
              background: 'radial-gradient(circle, rgba(0,255,255,0.08) 0%, transparent 70%)',
              zIndex: 0,
            }} />
            {/* Animated Glow Border Effect */}
            <div
              className="absolute rounded-full"
              style={{
                width: 'clamp(250px, 60vw, 430px)',
                height: 'clamp(250px, 60vw, 430px)',
                background: 'conic-gradient(from 0deg, #00FFFF, #0066FF, #00FFFF)',
                animation: 'ring-spin 6s linear infinite',
                padding: '3px',
                filter: 'blur(6px)',
                opacity: 0.9,
              }}
            />
            {/* Solid Border Container */}
            <div
              className="absolute rounded-full bg-background"
              style={{
                width: 'clamp(244px, calc(60vw - 6px), 424px)',
                height: 'clamp(244px, calc(60vw - 6px), 424px)',
              }}
            />
            {/* Inner Glow Ring */}
            <div
              className="absolute rounded-full"
              style={{
                width: 'clamp(240px, calc(60vw - 10px), 420px)',
                height: 'clamp(240px, calc(60vw - 10px), 420px)',
                background: 'conic-gradient(from 0deg, rgba(0,255,255,0.8), rgba(0,102,255,0.8), rgba(0,255,255,0.8))',
                animation: 'ring-spin 6s linear infinite',
                padding: '2px',
              }}
            />
            {/* Photo */}
            <img
              src="/profile.png"
              alt="Ansh Ojha"
              className="relative rounded-full object-cover"
              style={{
                width: 'clamp(230px, calc(60vw - 20px), 410px)',
                height: 'clamp(230px, calc(60vw - 20px), 410px)',
                objectPosition: 'center top',
                objectFit: 'cover',
                border: '4px solid #050a1a',
                background: '#050a1a',
                zIndex: 1,
              }}
            />
          </div>
        </div>

        {/* Name with Flip-Fade Animation */}
        <div className="font-display font-black leading-tight" style={{ perspective: "1000px" }}>
          <div className="flex flex-wrap justify-center gap-4">
            {/* ANSH */}
            <div className="flex gap-[0.1em]">
              {['A', 'N', 'S', 'H'].map((letter, i) => (
                <span
                  key={`ansh-${i}`}
                  className="inline-block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground"
                  style={{
                    transformStyle: "preserve-3d",
                    animation: loaded ? `flipFadeIn 0.6s ease-out ${0.1 * i}s both` : 'none',
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
            {/* OJHA */}
            <div className="flex gap-[0.1em]">
              {['O', 'J', 'H', 'A'].map((letter, i) => (
                <span
                  key={`ojha-${i}`}
                  className="inline-block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground"
                  style={{
                    transformStyle: "preserve-3d",
                    animation: loaded ? `flipFadeIn 0.6s ease-out ${0.4 + 0.1 * i}s both` : 'none',
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Badge */}
        <div
          className={`inline-block mt-4 sm:mt-5 mb-2 px-4 sm:px-6 py-2 border border-primary/50 rounded-full font-mono text-xs sm:text-sm text-primary tracking-wider transition-all duration-700 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ boxShadow: '0 0 8px rgba(0,255,255,0.4), inset 0 0 8px rgba(0,255,255,0.05)' }}
        >
          <span className="hidden sm:inline" style={{ color: '#e0ffff' }}>FREELANCER · JAVA DEVELOPER · DATA ANALYST · ML ENTHUSIAST</span>
          <span className="sm:hidden" style={{ color: '#e0ffff' }}>FREELANCER · DEVELOPER · ML</span>
        </div>

        {/* Floating pills */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-5 sm:mt-8 px-2">
          {pills.map((pill, i) => (
            <span
              key={pill}
              className={`px-3 sm:px-4 py-1.5 border border-primary/30 rounded-full font-mono text-xs sm:text-sm text-primary/90 tracking-wider animate-float transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ animationDelay: `${i * 0.7}s`, transitionDelay: `${0.4 + i * 0.1}s` }}
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Subtitle */}
        <p
          className={`mt-5 sm:mt-7 font-mono text-sm sm:text-base text-foreground/70 px-4 transition-all duration-700 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="hidden sm:inline">B.Tech CSE @ Lovely Professional University · 15+ Projects Delivered · 4⭐ Fiverr Rating</span>
          <span className="sm:hidden">B.Tech CSE @ LPU · 15+ Projects · 4⭐ Rating</span>
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 px-4 transition-all duration-700 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <button
            onClick={handleViewProjects}
            className="clip-btn w-full sm:w-auto px-6 sm:px-8 py-3 border border-primary font-display text-xs uppercase tracking-widest text-white hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:bg-primary/10 transition-all duration-300"
            data-hover
          >
            View Projects
          </button>
          <a
            href="/resume.pdf"
            download="Ansh_Ojha_Resume.pdf"
            onClick={(e) => { e.preventDefault(); setShowResume(true); }}
            className="clip-btn w-full sm:w-auto px-6 sm:px-8 py-3 border border-primary font-display text-xs uppercase tracking-widest text-white hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:bg-primary/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
            data-hover
          >
            <span>Download Resume</span>
            <span>↓</span>
          </a>
          <button
            onClick={() => scrollTo('contact')}
            className="clip-btn w-full sm:w-auto px-6 sm:px-8 py-3 border border-primary font-display text-xs uppercase tracking-widest text-white hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:bg-primary/10 transition-all duration-300"
            data-hover
          >
            Get In Touch
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 sm:mt-16 flex flex-col items-center gap-2">
          <span
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ animation: 'scrollPulse 1.5s ease-in-out infinite', color: '#00FFFF' }}
          >
            Scroll
          </span>
          <div className="w-[1px] h-8 relative overflow-hidden" style={{ background: 'rgba(0,255,255,0.2)' }}>
            <div className="absolute w-full h-3 animate-scroll-line" style={{ background: '#00FFFF' }} />
          </div>
        </div>
      </div>

      {/* Floating code symbols - left side */}
      <div className="absolute left-4 sm:left-10 top-0 bottom-0 hidden sm:flex flex-col justify-around pointer-events-none" style={{ zIndex: 1 }}>
        {['</>', '{ }', '=>', '( )'].map((sym, i) => (
          <span
            key={sym}
            className="font-mono text-base"
            style={{
              color: '#00FFFF',
              opacity: 0.06,
              animation: `floatUp ${7 + i * 1.5}s ease-in-out infinite`,
              animationDelay: `${i * 1.2}s`,
            }}
          >
            {sym}
          </span>
        ))}
      </div>

      {/* 3D orbital rings - Hidden on mobile for performance */}
      <div className="absolute inset-0 hidden sm:flex items-center justify-center pointer-events-none">
        <div
          className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] border border-primary/5 rounded-full"
          style={{ animation: 'spin 30s linear infinite', transformStyle: 'preserve-3d', transform: 'rotateX(60deg)' }}
        />
        <div
          className="absolute w-[400px] h-[400px] md:w-[550px] md:h-[550px] border border-secondary/5 rounded-full"
          style={{ animation: 'spin 25s linear infinite reverse', transformStyle: 'preserve-3d', transform: 'rotateX(70deg) rotateY(20deg)' }}
        />
      </div>

      <style>{`
        @keyframes spin { to { transform: rotateX(60deg) rotateZ(360deg); } }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        @keyframes spin-glow { to { transform: rotate(360deg); } }
        @keyframes ring-spin { to { transform: rotate(360deg); } }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0px); opacity: 0.08; }
          50% { transform: translateY(-18px); opacity: 0.14; }
        }
        @keyframes flipFadeIn {
          0% {
            transform: rotateX(90deg);
            opacity: 0;
            filter: blur(8px);
            transform-origin: center bottom;
          }
          100% {
            transform: rotateX(0deg);
            opacity: 1;
            filter: blur(0px);
            transform-origin: center bottom;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
