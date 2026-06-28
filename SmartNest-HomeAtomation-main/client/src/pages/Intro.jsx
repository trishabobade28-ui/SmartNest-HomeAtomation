import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Lock, Eye, Sparkles, Lightbulb, Tv, Video } from 'lucide-react';

const Intro = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 1. GSAP Camera movement and Slow Zoom effect on the Room mock
    const tl = gsap.timeline({
      onComplete: () => {
        // Automatically redirect to home after animation
        navigate('/home');
      }
    });

    // Logo fade-in and scale
    tl.fromTo('.logo-container', 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }
    );

    // Zooming the rooms perspective container
    tl.to('.room-3d', {
      scale: 1.15,
      z: 50,
      rotationX: 3,
      rotationY: -3,
      duration: 3.5,
      ease: 'power1.inOut'
    }, '-=0.5');

    // Floating objects animation
    gsap.to('.floating-lights', { y: -10, repeat: -1, yoyo: true, duration: 2, ease: 'power1.inOut' });
    gsap.to('.floating-tv', { y: 10, repeat: -1, yoyo: true, duration: 2.2, ease: 'power1.inOut', delay: 0.2 });
    gsap.to('.floating-cctv', { y: -8, repeat: -1, yoyo: true, duration: 1.8, ease: 'power1.inOut', delay: 0.4 });
    gsap.to('.floating-lock', { y: 12, repeat: -1, yoyo: true, duration: 2.5, ease: 'power1.inOut', delay: 0.1 });
    gsap.to('.floating-sensor', { y: -12, repeat: -1, yoyo: true, duration: 2.1, ease: 'power1.inOut', delay: 0.3 });

  }, [navigate]);

  const handleSkip = () => {
    navigate('/home');
  };

  return (
    <div className="relative min-h-screen w-screen overflow-hidden bg-offwhite flex flex-col items-center justify-center">
      {/* Background Starry/Tech Grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1.5px 1.5px, #c59d75 1.5px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} 
      />

      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute top-8 right-8 z-50 flex items-center gap-1.5 px-5 py-2.5 rounded-full glass hover:bg-white/60 hover:border-royal transition text-xs font-semibold tracking-wider text-navy hover:text-royal-dark uppercase cursor-pointer"
      >
        <span>Skip Intro</span>
        <ArrowRight size={14} />
      </button>

      {/* Outer 3D Room Container */}
      <div className="perspective-container w-full max-w-4xl aspect-video md:aspect-[21/9] flex items-center justify-center p-4">
        <div className="room-3d relative w-full h-full rounded-2xl glass-card border border-[#E8E1D6] overflow-hidden flex items-center justify-center shadow-2xl">
          
          {/* Pseudo-3D Living Room Luxury Background Layer */}
          <div 
            className="absolute inset-0 bg-cover bg-center filter brightness-[0.7] saturate-[0.9] transition-all duration-1000 transform scale-105"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80')`
            }}
          />

          {/* Luxury ambient glows */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-royal/30 rounded-full blur-[80px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-royal-dark/15 rounded-full blur-[90px] animate-pulse" />

          {/* Floating smart indicators */}
          {/* Smart Lights */}
          <div className="floating-lights absolute top-[12%] left-[25%] z-10 flex items-center gap-2 glass px-3 py-1.5 rounded-full border border-royal/40">
            <span className="w-2 h-2 rounded-full bg-royal animate-ping absolute" />
            <Lightbulb size={14} className="text-royal relative z-10" />
            <span className="text-[9px] uppercase font-bold tracking-widest text-navy">Smart Lights</span>
          </div>

          {/* Smart TV */}
          <div className="floating-tv absolute top-[48%] left-[10%] z-10 flex items-center gap-2 glass px-3 py-1.5 rounded-full border border-royal/30">
            <span className="w-2 h-2 rounded-full bg-royal-light animate-ping absolute" />
            <Tv size={14} className="text-royal relative z-10" />
            <span className="text-[9px] uppercase font-bold tracking-widest text-navy">Smart TV</span>
          </div>

          {/* CCTV */}
          <div className="floating-cctv absolute top-[18%] right-[15%] z-10 flex items-center gap-2 glass px-3 py-1.5 rounded-full border border-royal-dark/40">
            <span className="w-2 h-2 rounded-full bg-royal-dark animate-ping absolute" />
            <Video size={14} className="text-royal-dark relative z-10 animate-pulse" />
            <span className="text-[9px] uppercase font-bold tracking-widest text-navy">CCTV Active</span>
          </div>

          {/* Smart Lock */}
          <div className="floating-lock absolute bottom-[18%] left-[22%] z-10 flex items-center gap-2 glass px-3 py-1.5 rounded-full border border-royal/40">
            <span className="w-2 h-2 rounded-full bg-royal animate-ping absolute" />
            <Lock size={14} className="text-royal relative z-10" />
            <span className="text-[9px] uppercase font-bold tracking-widest text-navy">Smart Lock</span>
          </div>

          {/* Sensors */}
          <div className="floating-sensor absolute bottom-[25%] right-[25%] z-10 flex items-center gap-2 glass px-3 py-1.5 rounded-full border border-royal/40">
            <span className="w-2 h-2 rounded-full bg-royal animate-ping absolute" />
            <Eye size={14} className="text-royal relative z-10" />
            <span className="text-[9px] uppercase font-bold tracking-widest text-navy">Sensors Active</span>
          </div>

          {/* Core Intro Text & Branding */}
          <div className="logo-container text-center z-20 flex flex-col items-center justify-center p-8 bg-offwhite/85 backdrop-blur-md rounded-3xl border border-[#E8E1D6] shadow-xl">
            {/* Glowing icon */}
            <motion.div 
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="w-16 h-16 rounded-2xl bg-blue-gradient flex items-center justify-center text-white shadow-lg mb-4"
            >
              <Sparkles size={32} />
            </motion.div>
            
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-4xl md:text-5xl font-black tracking-widest text-navy mb-2"
            >
              SMART<span className="text-royal">NEST</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-xs md:text-sm text-royal-dark font-bold uppercase tracking-[0.25em] flex items-center gap-1.5"
            >
              <Sparkles size={14} />
              <span>Luxury Home Automation</span>
            </motion.p>
          </div>
          
          {/* Subtle Bottom Loading Line */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-[#E8E1D6]">
            <motion.div 
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 4.5, ease: 'linear' }}
              className="h-full bg-blue-gradient"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Intro;
