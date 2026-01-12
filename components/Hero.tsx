import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Icons } from '../constants';

const BubbleContainer: React.FC = () => {
  const bubbles = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 8 + 4}px`,
      duration: `${Math.random() * 12 + 15}s`,
      delay: `${Math.random() * 10}s`,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            '--duration': b.duration,
            animationDelay: b.delay,
          } as any}
        />
      ))}
    </div>
  );
};

const Hero: React.FC = () => {
  const [biomass, setBiomass] = useState<number | null>(null);
  const [carbon, setCarbon] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollDepth, setScrollDepth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBiomass(12450.8);
      setCarbon(3842.12);
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setBiomass(prev => (prev !== null ? prev + Math.random() * 0.1 : null));
      setCarbon(prev => (prev !== null ? prev + Math.random() * 0.02 : null));
    }, 2500);
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || isMobile) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 2;
      const y = (clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    const handleScroll = () => {
      const depth = window.scrollY;
      setScrollDepth(depth);
      
      const isSmallScreen = window.innerWidth < 768;
      
      // Responsive dynamic adjustments
      // On mobile, we reduce the intensity of transformations for performance
      const amplitudeFactor = isSmallScreen ? 600 : 900;
      const speedFactor = isSmallScreen ? 1000 : 1500;
      const opacityFactor = isSmallScreen ? 1200 : 1800;

      const amplitude = Math.max(0.4, 1 - (depth / amplitudeFactor));
      const speedMult = Math.max(0.5, 1 - (depth / speedFactor)); 
      const opacity = Math.max(0.3, 1 - (depth / opacityFactor));
      
      const root = document.documentElement;
      root.style.setProperty('--wave-amplitude', amplitude.toFixed(3));
      root.style.setProperty('--wave-speed-mult', speedMult.toFixed(3));
      root.style.setProperty('--wave-opacity', opacity.toFixed(3));
      
      // Shift depth color for immersion
      const darknessStep = isSmallScreen ? 80 : 50;
      const darkness = Math.min(26, 13 + (depth / darknessStep));
      root.style.setProperty('--depth-color', `#00${Math.round(darkness).toString(16).padStart(2, '0')}1c`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial check for viewport
    handleScroll();
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-teal"
    >
      <BubbleContainer />

      {/* Dynamic Background Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10" aria-hidden="true">
        <div 
          className="absolute top-0 left-0 w-72 md:w-96 h-72 md:h-96 bg-[#00FFC2] rounded-full filter blur-[80px] md:blur-[128px] transition-transform duration-1000 ease-out will-change-transform"
          style={{ transform: `translate(${mousePos.x * 40 - (scrollDepth * 0.05)}px, ${mousePos.y * 40}px)` }}
        ></div>
        <div 
          className="absolute bottom-0 right-0 w-72 md:w-96 h-72 md:h-96 bg-[#004B50] rounded-full filter blur-[80px] md:blur-[128px] transition-transform duration-1000 ease-out will-change-transform"
          style={{ transform: `translate(${mousePos.x * -30 + (scrollDepth * 0.03)}px, ${mousePos.y * -30}px)` }}
        ></div>
      </div>

      {/* Performance Optimized Wave System */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 transition-transform duration-1000 ease-out will-change-transform" 
        aria-hidden="true"
        style={{ transform: `translateY(${scrollDepth * 0.2}px)` }}
      >
        <svg
          className="waves"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shapeRendering="auto"
        >
          <defs>
            <path
              id="gentle-wave"
              d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
            />
          </defs>
          <g className="parallax">
            <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(0, 75, 80, 0.45)" />
            <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(0, 255, 194, 0.12)" />
            <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(0, 75, 80, 0.25)" />
            <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(0, 26, 28, 0.75)" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#00FFC2]/10 border border-[#00FFC2]/20 mb-8" role="status">
          <span className="w-2 h-2 rounded-full bg-[#00FFC2] animate-pulse mr-2" aria-hidden="true"></span>
          <span className="text-[10px] md:text-xs font-bold text-[#00FFC2] uppercase tracking-widest">Decentralized Ocean Verification Active</span>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          Cultivating the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FFC2] to-teal-400">Blue Frontier</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-base md:text-xl text-slate-400 mb-12 leading-relaxed px-4">
          Empowering Bangladesh's coastal communities through verified seaweed aquaculture and global carbon credits. Bridging global capital with local labor.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto mb-16 px-4" role="region" aria-label="Real-time environmental impact statistics">
          {/* Biomass Counter Card */}
          <div className="glass p-5 md:p-6 rounded-2xl flex flex-col items-center justify-center min-h-[120px] md:min-h-[140px] transition-all duration-500 hover:border-[#00FFC2]/40 group border border-white/5">
            {isLoading ? (
              <div className="w-full flex flex-col items-center space-y-4 animate-pulse" aria-hidden="true">
                <div className="h-4 w-28 bg-[#00FFC2]/20 rounded-full"></div>
                <div className="h-10 w-40 bg-white/5 rounded-xl"></div>
              </div>
            ) : (
              <>
                <div className="text-[#00FFC2] mb-2 flex items-center space-x-2 group-hover:scale-105 transition-transform duration-300">
                  <Icons.BioMass />
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider" id="biomass-label">Seaweed Biomass (kg)</span>
                </div>
                <div 
                  className="text-3xl md:text-4xl font-mono font-bold text-white text-glow" 
                  aria-labelledby="biomass-label"
                  aria-live="polite"
                >
                  {biomass?.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                </div>
              </>
            )}
          </div>
          
          {/* Carbon Counter Card */}
          <div className="glass p-5 md:p-6 rounded-2xl flex flex-col items-center justify-center min-h-[120px] md:min-h-[140px] transition-all duration-500 hover:border-[#00FFC2]/40 group border border-white/5">
            {isLoading ? (
              <div className="w-full flex flex-col items-center space-y-4 animate-pulse" aria-hidden="true">
                <div className="h-4 w-32 bg-[#00FFC2]/20 rounded-full"></div>
                <div className="h-10 w-36 bg-white/5 rounded-xl"></div>
              </div>
            ) : (
              <>
                <div className="text-[#00FFC2] mb-2 flex items-center space-x-2 group-hover:scale-105 transition-transform duration-300">
                  <Icons.Carbon />
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider" id="carbon-label">Carbon Sequestered (t)</span>
                </div>
                <div 
                  className="text-3xl md:text-4xl font-mono font-bold text-white text-glow" 
                  aria-labelledby="carbon-label"
                  aria-live="polite"
                >
                  {carbon?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 px-4">
          <button className="w-full sm:w-auto px-10 py-4 rounded-xl bg-[#00FFC2] text-[#004B50] font-bold text-base md:text-lg shadow-xl hover:shadow-[#00FFC2]/30 hover:-translate-y-1 transition-all active:scale-95">
            Invest in Blue Growth
          </button>
          <button className="w-full sm:w-auto px-10 py-4 rounded-xl border border-slate-700 text-white font-bold text-base md:text-lg glass hover:bg-white/10 transition-all active:scale-95">
            Coastal Opportunities
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-[#00FFC2]/30 animate-bounce" aria-hidden="true">
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;