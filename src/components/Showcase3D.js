"use client";
import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Float, 
  ContactShadows, 
  Environment, 
  PerspectiveCamera,
  BakeShadows,
  Instances,
  Instance,
  Sparkles,
  useGLTF
} from '@react-three/drei';
import * as THREE from 'three';

// --- HYPER-DENSE RICE (20,000+ GRAINS) ---
function MaxDetailRice({ count = 20000 }) {
  const riceData = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
        // Uniform radial distribution
        const r = Math.sqrt(Math.random()) * 2.45; 
        const theta = Math.random() * Math.PI * 2;
        
        // Exact contour of the rice mound surface
        const surfaceY = 3.6 - (0.05 * r * r);
        
        // Distribute them in a dense layer up to 2 units deep perfectly forming the mound
        const depth = Math.random() * 2.0; 
        const y = surfaceY - depth;
        
        // Blend white rice with 10% golden saffron rice
        const isSaffron = Math.random() > 0.9;
        
        temp.push({
            pos: [Math.cos(theta) * r, y, Math.sin(theta) * r],
            rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
            color: isSaffron ? '#FFC107' : ['#FFFFFF', '#FAFAFA', '#F5F5F5'][Math.floor(Math.random() * 3)],
            // Thick, plump basmati grain shape
            scale: [1, 2.5 + Math.random()*0.5, 1] 
        });
    }
    return temp;
  }, [count]);

  return (
    <Instances range={count} castShadow receiveShadow>
      {/* Plump grain dimensions */}
      <sphereGeometry args={[0.045, 6, 6]} />
      <meshStandardMaterial roughness={0.8} metalness={0} />
      {riceData.map((r, i) => (
        <Instance key={i} position={r.pos} rotation={r.rot} color={r.color} scale={r.scale} />
      ))}
    </Instances>
  );
}

// --- ROASTED TEXTURED SEEKH ---
function RoastedSeekh({ count = 5 }) {
  return (
    <group>
      {[...Array(count)].map((_, i) => (
        // Spaced evenly along the X-axis (left to right), pointing along the Z-axis (parallel to rods)
        <group key={i} position={[(i - 2) * 1.4, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
          {/* Iron Skewer extended across grill */}
          <mesh><cylinderGeometry args={[0.06, 0.06, 9.5, 8]} /><meshStandardMaterial color="#222" metalness={0.9} roughness={0.3} /></mesh>
          
          {/* Rough Meat Texture centered on skewer */}
          <mesh castShadow>
             {/* Creating low-poly cylindrical meaty chunks */}
             <cylinderGeometry args={[0.38, 0.35, 4.8, 8]} />
             <meshPhysicalMaterial color="#5D241E" roughness={0.9} sheen={0.8} sheenColor="#FF6F00" clearcoat={0.2} clearcoatRoughness={0.5} />
          </mesh>
          
          {/* Bumpy Roasted Detail & Char marks (Low Poly) */}
          {[...Array(70)].map((_, j) => (
             <mesh key={j} position={[(Math.random()-0.5)*0.38, (Math.random()-0.5)*4.6, (Math.random()-0.5)*0.38]} scale={0.1 + Math.random()*0.15}>
                <dodecahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color={Math.random() > 0.6 ? "#0a0a0a" : "#BC4A15"} roughness={1} metalness={0.1} />
             </mesh>
          ))}
          
          {/* Dripping juices on bottom edge */}
          {[...Array(6)].map((_, j) => (
             <mesh key={`juice-${j}`} position={[(Math.random()-0.5)*0.2, (Math.random()-0.5)*4.4, 0.38]} scale={0.08}>
                <sphereGeometry args={[1, 4, 4]} />
                <meshPhysicalMaterial color="#FFB300" roughness={0} transmission={1} ior={1.5} />
             </mesh>
          ))}
          <pointLight position={[0, 0, 0.6]} intensity={2} color="#FF3D00" />
        </group>
      ))}
    </group>
  );
}

// --- 3D MASALA & GARNISH ---
function GourmetGarnish() {
  return (
    <group>
      {/* 1. STAR ANISE (CHAKRI PHOOL) */}
      {[...Array(6)].map((_, i) => {
         const r = Math.random() * 2.0;
         const theta = Math.random() * Math.PI * 2;
         const y = 3.65 - (0.05 * r * r);
         return (
        <group key={i} position={[Math.cos(theta)*r, y, Math.sin(theta)*r]} rotation={[Math.random(),Math.random(),0]} scale={0.25}>
           {[...Array(8)].map((_, j) => (
             <mesh key={j} rotation={[0, (j * Math.PI) / 4, 0]}><coneGeometry args={[0.4, 2, 8]} /><meshStandardMaterial color="#3E2723" /></mesh>
           ))}
        </group>
      )})}
      {/* 2. CARDAMOM (ELAICHI) */}
      {[...Array(12)].map((_, i) => {
         const r = Math.random() * 2.2;
         const theta = Math.random() * Math.PI * 2;
         const y = 3.65 - (0.05 * r * r);
         return (
         <mesh key={`e-${i}`} position={[Math.cos(theta)*r, y, Math.sin(theta)*r]} scale={0.1}>
            <sphereGeometry args={[1, 12, 12]} scale={[1, 1.8, 1]} />
            <meshStandardMaterial color="#8BC34A" />
         </mesh>
      )})}
      {/* 3. DHANIYA (CORIANDER) */}
      {[...Array(40)].map((_, i) => {
         const r = Math.random() * 2.3;
         const theta = Math.random() * Math.PI * 2;
         const y = 3.68 - (0.05 * r * r);
         return (
         <mesh key={`c-${i}`} position={[Math.cos(theta)*r, y, Math.sin(theta)*r]} rotation={[Math.random(), Math.random(), 1]}>
             <planeGeometry args={[0.15, 0.15]} />
             <meshStandardMaterial color="#2E7D32" side={THREE.DoubleSide} />
         </mesh>
      )})}
    </group>
  );
}

// --- DISH 1: THE MESHY AI BIRYANI ---
function MaxBiryani() {
  const { scene } = useGLTF('/meshy_biryani.glb');

  // Traverse the AI generated model to fix common texture/rendering bugs
  // like missing shadows, accidental metallic shine, or buggy transparency
  React.useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        // PERFORMANCE FIX: Turned off dynamic shadows for this heavy 33MB mesh
        // Meshy AI already has photo-realistic baked shadows in its texture map!
        child.castShadow = false;
        child.receiveShadow = false;
        
        if (child.material) {
          // Fix dull AI colors with a very gentle, warm brightness boost
          // Avoid 2.2+ values which cause severe washout/over-exposure.
          child.material.color = new THREE.Color(1.15, 1.12, 1.10);
          child.material.metalness = 0.0;
          child.material.roughness = 1.0;
          child.material.transparent = false; 
          child.material.depthWrite = true;
          child.material.side = THREE.DoubleSide; 
          child.material.needsUpdate = true;
        }
      }
    });
  }, [scene]);

  return (
    // Moved to the Right-Middle corner to prevent cutoff
    <group position={[1.5, 1.0, 0]}>
      {/* Live Smoke / Steam Effect floating up */}
      <Sparkles 
         position={[0, 0, 0]} 
         count={60} 
         scale={[4, 5, 4]} 
         size={18} 
         speed={0.4} 
         opacity={0.15} 
         color="#FFFFFF" 
         noise={1} 
      />

      <pointLight position={[2, 4, 2]} intensity={4} color="#FFF59D" distance={10} />
      <pointLight position={[-2, 3, -1]} intensity={3} color="#FF9800" distance={8} />

      <group position={[0, -1.8, 0]} scale={5.5}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload('/meshy_biryani.glb');

// --- DISH 2: SHINING OPEN BBQ GRILL ---
function MaxOpenGrill() {
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, -1, 0]}>
        <sphereGeometry args={[3.4, 48, 24, 0, Math.PI * 2, Math.PI/2, Math.PI]} />
        <meshPhysicalMaterial color="#BDBDBD" roughness={0.3} metalness={0.8} clearcoat={0.5} clearcoatRoughness={0.2} side={THREE.DoubleSide} />
      </mesh>
      <group position={[0, 0.2, 0]}>
        {[...Array(18)].map((_, i) => (
          <mesh key={i} position={[(i - 8.5) * 0.38, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 6.8, 8]} />
            <meshStandardMaterial color="#555" metalness={0.8} roughness={0.4} />
          </mesh>
        ))}
      </group>
      
      {/* REALISTIC COALS & FIRE */}
      <group position={[0, -1.2, 0]}>
        {/* Ash Base */}
        <mesh>
          <cylinderGeometry args={[3.2, 3.2, 0.4, 32]} />
          <meshStandardMaterial color="#1f1c1a" roughness={1} />
        </mesh>
        {/* Burning Coals - Tightly Packed */}
        {[...Array(120)].map((_, idx) => {
          const r = Math.sqrt(Math.random()) * 3.1;
          const theta = Math.random() * Math.PI * 2;
          const isHot = Math.random() > 0.3; // High chance of glowing
          const sX = 0.3 + Math.random() * 0.4;
          const sY = 0.2 + Math.random() * 0.3;
          const sZ = 0.3 + Math.random() * 0.4;
          return (
            <mesh key={`coal-${idx}`} position={[r * Math.cos(theta), 0.2 + Math.random()*0.25, r * Math.sin(theta)]} rotation={[Math.random(), Math.random(), Math.random()]} scale={[sX, sY, sZ]}>
               <dodecahedronGeometry args={[1, 1]} />
               <meshStandardMaterial 
                 color={isHot ? "#FF2400" : "#111"} 
                 emissive={isHot ? "#FF4500" : "#000"} 
                 emissiveIntensity={isHot ? Math.random() * 15 + 5 : 0} 
                 roughness={0.9} 
               />
            </mesh>
          );
        })}
        {/* Intense Internal Fire Glow */}
        <pointLight position={[0, 1.0, 0]} intensity={60} color="#FF6F00" distance={6} decay={1.8} />
        <pointLight position={[1, 0.8, -1]} intensity={40} color="#FF3D00" distance={5} decay={1.5} />
        <pointLight position={[-1, 0.8, 1]} intensity={40} color="#FF6F00" distance={5} decay={1.5} />
      </group>

      <RoastedSeekh count={5} />
      <Sparkles count={200} scale={5} size={6} color="#FFB300" speed={1} />
    </group>
  );
}

// --- DISH 3: REALISTIC LAYERED DAL GOSHT ---
function MaxDalGosht() {
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, -1, 0]}>
        <latheGeometry args={[useMemo(() => [
          new THREE.Vector2(0, 0), new THREE.Vector2(2, 0), new THREE.Vector2(3.2, 1.2),
          new THREE.Vector2(2.8, 2.8), new THREE.Vector2(3.2, 3)
        ], []), 64]} />
        <meshPhysicalMaterial color="#B0A090" roughness={0.2} metalness={0.9} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>
      {/* 3D Liquid Surface (Salan) made deeper and curvier */}
      <mesh position={[0, 2.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.7, 64]} />
        <meshPhysicalMaterial color="#E67E22" roughness={0.1} metalness={0.1} sheen={3} sheenColor="#FFD54F" clearcoat={1} clearcoatRoughness={0.1} bumpScale={0.02} />
      </mesh>
      {/* Chunky Irregular Meat Pieces submerged */}
      {[...Array(12)].map((_, i) => (
         <mesh key={`meat-${i}`} position={[(Math.random()-0.5)*3.8, 2.1, (Math.random()-0.5)*3.8]} rotation={[Math.random(), Math.random(), Math.random()]} scale={[0.5 + Math.random()*0.5, 0.3 + Math.random()*0.3, 0.5 + Math.random()*0.5]}>
            <dodecahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color="#3E1509" roughness={1} />
         </mesh>
      ))}
      {/* OIL PATCHES (REALLY SPICY) */}
      {[...Array(30)].map((_, i) => (
         <mesh key={`oil-${i}`} position={[(Math.random()-0.5)*4.5, 2.22, (Math.random()-0.5)*4.5]} rotation={[-Math.PI/2, 0, 0]}>
            <circleGeometry args={[0.15 + Math.random()*0.6, 24]} />
            <meshBasicMaterial color="#BF360C" transparent opacity={0.7} blending={THREE.AdditiveBlending} />
         </mesh>
      ))}
      {/* Floating Red Chili Flakes */}
      {[...Array(100)].map((_, i) => (
         <mesh key={`flake-${i}`} position={[(Math.random()-0.5)*4.8, 2.23, (Math.random()-0.5)*4.8]} rotation={[0, Math.random()*Math.PI, 0]}>
            <planeGeometry args={[0.08, 0.08]} />
            <meshStandardMaterial color="#D84315" side={THREE.DoubleSide} />
         </mesh>
      ))}
      <GourmetGarnish />
      <pointLight position={[0, 4, 0]} intensity={15} color="#FFCA28" distance={12} decay={1.5} />
    </group>
  );
}

export default function Showcase3D({ activeDish }) {
  return (
    <div className="w-full h-full relative" style={{ background: 'transparent' }}>
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 18, 45]} fov={35} />
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <ambientLight intensity={1.5} />
          <spotLight position={[30, 40, 30]} intensity={8} decay={2} castShadow />
          
          <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
            <group position={[0, -2, 0]} scale={2.8}>
              {activeDish === 'biryani' && <MaxBiryani />}
              {activeDish === 'tandoor' && <MaxOpenGrill />}
              {activeDish === 'dalgosht' && <MaxDalGosht />}
            </group>
          </Float>

          {/* frames={1} computes shadows ONCE, completely eliminating orbiting/spinning lag */}
          <ContactShadows position={[0, -8, 0]} opacity={0.9} scale={70} blur={4} far={20} frames={1} />
          <OrbitControls enableZoom={false} makeDefault rotateSpeed={0.8} />
        </Suspense>
      </Canvas>
    </div>
  );
}
