"use client";
import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  PerspectiveCamera,
  ContactShadows,
  Environment,
  Html,
  Float,
  Instances,
  Instance,
  OrbitControls,
  Text,
} from "@react-three/drei";
import * as THREE from "three";
import { useCart } from "@/context/CartContext";

// --- Procedural Spice: Star Anise ---
function StarAnise({ position, rotation, scale = 0.5 }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh key={i} rotation={[0, (i * Math.PI) / 4, 0]}>
          <coneGeometry args={[0.2, 0.8, 4]} />
          <meshPhysicalMaterial color="#3d1b0b" roughness={1} metalness={0} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshPhysicalMaterial color="#2d1408" />
      </mesh>
    </group>
  );
}

// --- Assembly Engine ---
function AssemblyDish({ dish, progress }) {
  const count = 1500; // Total grains for performance
  const instances = useRef();

  // Cinematic "Whoosh" Easing: cubic-out like effect
  const easedProgress = 1 - Math.pow(1 - progress, 3);

  const [initialData] = useState(() => {
    return Array.from({ count }).map(() => ({
       pos: new THREE.Vector3((Math.random() - 0.5) * 50, (Math.random() - 0.5) * 50, (Math.random() - 0.5) * 50),
       rot: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
       scale: 0.05 + Math.random() * 0.1,
       color: Math.random() > 0.8 ? "#FFD700" : "#ffffff" // Saffron / White rice
    }));
  });

  const [targetPositions] = useState(() => {
     // Pre-calculate target positions for a Biryani Plate (Circular)
     return Array.from({ count }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * 5; // Plate radius
        return new THREE.Vector3(
           Math.cos(angle) * radius,
           Math.random() * 0.5, // Thickness of the pile
           Math.sin(angle) * radius
        );
     });
  });

  const tempObj = new THREE.Object3D();

  useFrame((state) => {
     if (!instances.current) return;
     
     const time = state.clock.getElapsedTime();
     
     for (let i = 0; i < count; i++) {
        const { pos, rot, scale } = initialData[i];
        const target = targetPositions[i];
        
        // Lerp based on eased progress
        tempObj.position.lerpVectors(pos, target, easedProgress);
        
        // Add "Whirlpool" effect during mid-assembly
        if (progress > 0.1 && progress < 0.9) {
           const angle = time * 2 + i;
           const radius = (1 - progress) * 2;
           tempObj.position.x += Math.cos(angle) * radius;
           tempObj.position.z += Math.sin(angle) * radius;
        }

        tempObj.rotation.set(rot.x + time * (1 - progress), rot.y + time, rot.z);
        tempObj.scale.setScalar(scale);
        tempObj.updateMatrix();
        instances.current.setMatrixAt(i, tempObj.matrix);
     }
     instances.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={instances} args={[null, null, count]} castShadow receiveShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.4, 6]} />
        <meshPhysicalMaterial roughness={0.1} metalness={0.2} color="#fffcf5" clearcoat={1} />
      </instancedMesh>
      
      {/* Central Signature Item (Glossy Meat / Core) */}
      <Float speed={3} rotationIntensity={1} floatIntensity={1}>
         <mesh position={[0, easedProgress * 1.5, 0]} castShadow>
            <dodecahedronGeometry args={[1.6 * easedProgress, 0]} />
            <meshPhysicalMaterial 
               color="#3d1b0b" 
               roughness={0.1} 
               metalness={0} 
               transmission={0.05}
               thickness={0.5}
               clearcoat={1}
               clearcoatRoughness={0}
            />
         </mesh>
         {progress > 0.8 && (
            <group position={[0, 1.2, 0]}>
               <StarAnise position={[2.5, 0, 1.2]} rotation={[0.4, 0.2, 0]} />
               <StarAnise position={[-1.5, 0.5, -2.5]} rotation={[-0.4, 1.2, 0.5]} scale={0.4} />
            </group>
         )}
      </Float>
    </group>
  );
}

export default function DishAssembly3D() {
  const [dishes, setDishes] = useState([]);
  const [selectedDish, setSelectedDish] = useState(null);
  const [progress, setProgress] = useState(0);
  const [activeCategory, setActiveCategory] = useState("BIRYANI");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/dishes')
      .then(r => r.json())
      .then(data => {
        setDishes(data);
        if (data.length > 0) setSelectedDish(data[0]);
      });
  }, []);

  const categories = useMemo(() => [...new Set(dishes.map(d => d.category))], [dishes]);

  // Smoothly animate progress
  useEffect(() => {
     let frame;
     const animate = () => {
        setProgress(prev => {
           const target = 1;
           const delta = (target - prev) * 0.05;
           if (Math.abs(delta) < 0.001) return target;
           return prev + delta;
        });
        frame = requestAnimationFrame(animate);
     };
     
     // Reset and start animation when dish changes
     setProgress(0);
     animate();
     
     return () => cancelAnimationFrame(frame);
  }, [selectedDish]);

  const filteredDishes = dishes.filter(d => d.category === activeCategory);

  return (
    <section id="menu" className="relative w-full max-md:h-[100dvh] md:h-screen bg-[#050505] overflow-hidden flex flex-col md:flex-row">
      {/* 3D Showcase Area */}
      <div className="max-md:h-[45vh] max-md:shrink-0 md:flex-grow md:h-full relative">
        <Canvas shadows dpr={[1, 1.5]}>
           <React.Suspense fallback={null}>
             <PerspectiveCamera makeDefault position={[0, 8, 15]} fov={35} />
             <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2} />
             <ambientLight intensity={0.5} />
             <spotLight position={[10, 20, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
             <pointLight position={[-10, -10, -10]} intensity={1} color="#ffde7d" />
             
             {selectedDish && <AssemblyDish dish={selectedDish} progress={progress} />}
             
             <Environment preset="studio" />
             <ContactShadows position={[0, -0.5, 0]} opacity={0.5} scale={20} blur={2.5} far={4} />
           </React.Suspense>
        </Canvas>

        {/* Cinematic Label */}
        <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 pointer-events-none">
           <h2 className="text-white font-black text-4xl md:text-6xl uppercase tracking-tighter leading-none opacity-20">
              Selection.<br/>Assembly.
           </h2>
        </div>
      </div>

      {/* Glassmorphic Sidebar */}
      <div className="w-full md:w-[450px] max-md:flex-1 md:h-full bg-white/5 backdrop-blur-3xl border-t md:border-t-0 md:border-l border-white/10 flex flex-col p-6 md:p-8 z-10 overflow-y-auto">
         <div className="mb-6 md:mb-12">
            <span className="text-red-600 font-black tracking-widest text-xs uppercase mb-2 block">Premium Experience</span>
            <h1 className="text-white text-4xl font-display font-black leading-tight">Interactive <br/><span className="text-red-600">Alumni</span> Menu</h1>
         </div>

         {/* Category Tabs */}
         <div className="flex gap-2 mb-8 overflow-x-auto pb-4 custom-scrollbar">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all shadow-lg ${activeCategory === cat ? 'bg-red-600 text-white shadow-red-600/30' : 'bg-white/5 text-gray-400 hover:text-white border border-white/5'}`}
              >
                {cat}
              </button>
            ))}
         </div>

         {/* Dish List */}
         <div className="flex flex-col gap-5">
            {filteredDishes.map((dish) => (
              <button 
                key={dish._id}
                onClick={() => setSelectedDish(dish)}
                className={`flex justify-between items-center p-7 rounded-[2rem] transition-all border group text-left ${selectedDish?._id === dish._id ? 'bg-white/10 border-red-600 shadow-2xl scale-[1.02]' : 'bg-white/[0.03] border-white/5 hover:border-white/20'}`}
              >
                 <div className="flex flex-col">
                    <span className={`font-display font-black text-lg mb-1 transition-colors ${selectedDish?._id === dish._id ? 'text-red-600' : 'text-white'}`}>{dish.name}</span>
                    <span className="text-gray-500 text-[9px] uppercase font-black tracking-[0.2em]">Select Dish Assembly</span>
                 </div>
                 <div className="flex flex-col items-end">
                    <span className="text-white font-black text-xl mb-4 italic tracking-tighter">{dish.price}</span>
                    <div 
                      onClick={(e) => { e.stopPropagation(); addToCart(dish); }}
                      className="bg-white text-black p-3 rounded-2xl hover:bg-black hover:text-white transition-all shadow-xl active:scale-95 flex items-center gap-2 group/btn"
                    >
                       <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
                       <span className="text-[10px] font-black uppercase hidden group-hover/btn:inline">Add</span>
                    </div>
                 </div>
              </button>
            ))}
         </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { height: 1px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
      `}</style>
    </section>
  );
}
