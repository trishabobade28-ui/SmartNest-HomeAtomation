import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Cpu, Lightbulb, Leaf, Headphones, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-offwhite">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1 text-xs text-royal font-bold uppercase tracking-widest">
        <Link to="/home" className="text-navy-light hover:text-navy transition">Home</Link>
        <span className="text-navy-light/60 font-normal">/</span>
        <span>About Us</span>
      </div>

      {/* Two Columns Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading, About text, Two Highlight points */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <span className="text-royal font-extrabold text-xs uppercase tracking-widest block">
              About SmartNest
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-navy leading-tight tracking-tight">
              Redefining <br />
              Luxury Living
            </h1>
          </div>
          
          <p className="text-navy-light text-sm md:text-base leading-relaxed font-medium">
            SmartNest is a premium home-automation integration company, engineering high-end, reliable smart living and secure environments.
          </p>

          {/* Two Highlight Points */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="flex gap-3.5 items-start">
              <div className="w-10 h-10 rounded-xl bg-royal/10 border border-royal/15 flex items-center justify-center shrink-0">
                <ShieldCheck className="text-royal" size={20} />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-navy uppercase tracking-wider">100% Secure</h4>
                <p className="text-navy-light text-[11px] font-medium leading-normal">Enterprise grade security for your home.</p>
              </div>
            </div>
            
            <div className="flex gap-3.5 items-start">
              <div className="w-10 h-10 rounded-xl bg-royal/10 border border-royal/15 flex items-center justify-center shrink-0">
                <Cpu className="text-royal" size={20} />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-navy uppercase tracking-wider">Smart Integration</h4>
                <p className="text-navy-light text-[11px] font-medium leading-normal">Unified control of all your smart devices.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column: Smart home interior image */}
        <div className="lg:col-span-5 rounded-[32px] overflow-hidden shadow-xl border border-[#E8E1D6] relative aspect-[4/3] bg-offwhite-dark">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80" 
            alt="Smart nest luxury living room lounge" 
            className="w-full h-full object-cover filter brightness-[0.9] saturate-[0.95] hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Bottom Grid: Mission and 4 Feature Cards side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6 border-t border-[#E8E1D6]/40">
        {/* Left: Our Mission Card */}
        <div className="lg:col-span-5 bg-white border border-[#E8E1D6] p-8 rounded-3xl shadow-sm flex flex-col justify-center space-y-4">
          <span className="text-royal font-extrabold text-xs uppercase tracking-widest block flex items-center gap-1.5">
            <Sparkles size={13} />
            <span>Our Mission</span>
          </span>
          <h3 className="text-xl font-bold text-navy">Our Mission</h3>
          <p className="text-navy-light text-xs leading-relaxed font-medium">
            We believe a modern home should be intelligent, secure and effortless. Our mission is to deliver advanced automation solutions that enhance comfort, save energy and elevate everyday living. From design consulting to precision installation, SmartNest provides end-to-end solutions tailored to your lifestyle.
          </p>
        </div>

        {/* Right: 4 Feature Cards row */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Smart Living", desc: "Intelligent solutions for modern lifestyles.", icon: <Lightbulb size={20} className="text-royal" /> },
            { title: "Advanced Security", desc: "Protection and peace of mind always.", icon: <ShieldCheck size={20} className="text-royal" /> },
            { title: "Energy Efficient", desc: "Save energy with smart automation.", icon: <Leaf size={20} className="text-royal" /> },
            { title: "Expert Support", desc: "24/7 support from our automation experts.", icon: <Headphones size={20} className="text-royal" /> }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E8E1D6] p-5 rounded-2xl shadow-sm flex flex-col justify-between items-start space-y-4 hover:shadow-glass transition duration-300">
              <div className="w-10 h-10 rounded-xl bg-royal/10 border border-royal/15 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-[11px] font-black text-navy uppercase tracking-wider">{item.title}</h4>
                <p className="text-[10px] text-navy-light/90 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
