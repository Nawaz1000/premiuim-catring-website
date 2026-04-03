"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

const dishes = [
  { id: 'tandoor', title: 'TANDOOR', subtitle: 'Live BBQ Grill', desc: 'Sizzling Seekh Kebabs and Tikkas prepared on a live open-grill with charcoal heat.', price: '₹450/Pl', rating: 4.9, bg: '#7f1d1d', video: '/tandoor_video.mp4', scale: 1.05, position: 'center bottom' }, 
  { id: 'biryani', title: 'BIRYANI', subtitle: 'Premium Dum', desc: 'Indulge in our world-famous Dum Biryani with glistening saffron rice and rich spices.', price: '₹950/kg', rating: 5.0, bg: '#92400e', video: '/hero_video.mp4', scale: 1.15, position: 'center' }, 
  { id: 'dalgosht', title: 'DAL GOSHT', subtitle: 'Comfort Food', desc: 'Thick, rich, and creamy mutton gravy served with traditional aromatic spices.', price: '₹1100/kg', rating: 4.8, bg: '#14532d', video: '/dal_video.mp4', scale: 1.1, position: 'center' } 
];

export default function Hero() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const currentDish = dishes[currentIdx];

  const nextDish = () => setCurrentIdx((c) => (c + 1) % dishes.length);

  // Auto-Play Slider
  useEffect(() => {
    const timer = setInterval(() => nextDish(), 6500);
    return () => clearInterval(timer);
  }, [currentIdx]);

  return (
    <section id="home" className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden pt-16 bg-black">
      
      {/* 1. VIDEO LAYER (Z=1) */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden opacity-70 flex items-center justify-center">
        <AnimatePresence mode="wait">
           <motion.video 
              key={currentDish.video}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              autoPlay 
              loop 
              muted 
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              style={{ 
                scale: currentDish.scale,
                objectPosition: currentDish.position 
              }}
           >
             <source src={currentDish.video} type="video/mp4" />
           </motion.video>
        </AnimatePresence>
      </div>

      {/* Vignette & Grain Overlay */}
      <div className="absolute inset-0 z-[2] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.85)_100%)]"></div>

      {/* 4. FLOATING UI PERIPHERY LAYER (Z=30) */}
      <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-6 md:p-12 pb-10">
        
        {/* Top Badges */}
        <div className="w-full flex justify-between items-start mt-6 md:mt-4 max-w-7xl mx-auto px-2">
          <AnimatePresence mode="wait">
             <motion.div
               key={"sub" + currentDish.id}
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: 20 }}
               transition={{ duration: 0.5 }}
               className="bg-black/30 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full pointer-events-auto shadow-xl"
             >
                <span className="text-white font-bold tracking-widest text-[10px] md:text-sm uppercase shadow-black drop-shadow-md">
                  {currentDish.subtitle}
                </span>
             </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
             <motion.div
               key={"rate" + currentDish.id}
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: 20 }}
               transition={{ duration: 0.5 }}
               className="bg-black/30 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2 pointer-events-auto shadow-xl"
             >
                <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-secondary text-secondary drop-shadow" />)}
                </div>
                <span className="text-white font-bold text-xs md:text-sm drop-shadow-md">{currentDish.rating}</span>
             </motion.div>
          </AnimatePresence>
        </div>

        {/* Center-Left & Center-Right Info (Desktop Only) */}
        <div className="hidden lg:flex absolute inset-0 items-center justify-between px-20 xl:px-32 max-w-[1600px] mx-auto pointer-events-none">
           <AnimatePresence mode="wait">
             <motion.div
                key={"price" + currentDish.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-black/20 backdrop-blur-3xl border border-white/10 p-6 rounded-3xl w-56 shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto relative overflow-hidden"
             >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
                <p className="text-white/60 text-[10px] uppercase tracking-[0.2em] mb-1 relative z-10">Starting Price</p>
                <p className="text-white text-4xl font-black relative z-10 drop-shadow-xl">{currentDish.price}</p>
             </motion.div>
           </AnimatePresence>

           <AnimatePresence mode="wait">
             <motion.div
                key={"desc" + currentDish.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-black/20 backdrop-blur-3xl border border-white/10 p-6 rounded-3xl w-72 shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto relative overflow-hidden text-right"
             >
                <div className="absolute inset-0 bg-gradient-to-bl from-white/10 to-transparent opacity-50"></div>
                <p className="text-white/60 text-[10px] uppercase tracking-[0.2em] mb-2 relative z-10">Signature Dish</p>
                <p className="text-white/90 text-sm leading-relaxed relative z-10 font-medium drop-shadow-xl">{currentDish.desc}</p>
             </motion.div>
           </AnimatePresence>
        </div>

        {/* Bottom Bar: Indicators & CTA */}
        <div className="w-full flex justify-center pointer-events-auto max-w-7xl mx-auto px-2 relative z-50">
           {/* Wrap in a glass panel for grounded feeling */}
           <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-4 md:p-6 rounded-[2rem] md:rounded-full w-full flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
              
              {/* Mobile Only: Price & Desc */}
              <div className="lg:hidden text-center w-full block">
                 <AnimatePresence mode="wait">
                    <motion.div
                       key={"mob" + currentDish.id}
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -10 }}
                       transition={{ duration: 0.3 }}
                       className="flex flex-col gap-1"
                    >
                       <span className="text-white text-2xl font-black drop-shadow-md">{currentDish.price}</span>
                       <span className="text-white/80 text-xs px-4 leading-relaxed">{currentDish.desc}</span>
                    </motion.div>
                 </AnimatePresence>
              </div>

              {/* Slider Indicators */}
              <div className="flex gap-3 justify-center w-full md:w-auto">
                {dishes.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrentIdx(i)}
                    className={`h-2.5 rounded-full transition-all duration-500 ${i === currentIdx ? 'w-10 bg-white ring-2 ring-white/50 shadow-[0_0_15px_rgba(255,255,255,0.8)]' : 'w-2.5 bg-white/30 hover:bg-white/60'}`} 
                    aria-label={`Show ${dishes[i].title}`}
                  />
                ))}
              </div>
              
              <button className="bg-white text-black px-8 py-3.5 md:py-4 rounded-full font-black text-[11px] md:text-sm tracking-widest uppercase hover:scale-105 transition-all shadow-xl hover:bg-secondary flex items-center gap-3 group w-full md:w-auto justify-center">
                 Book Now
                 <div className="bg-black text-white p-1 rounded-full group-hover:bg-black group-hover:text-secondary transition-colors">
                    <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-0.5 transition-transform" />
                 </div>
              </button>
           </div>
        </div>

      </div>
    </section>
  );
}

