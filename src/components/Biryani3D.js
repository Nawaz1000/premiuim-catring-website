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
  RandomizedLight
} from '@react-three/drei';
import * as THREE from 'three';

// --- MASALA BIRYANI CONTENT (REFINED) ---
function SpicyBiryani() {
  const riceCount = 500;
  const meatCount = 12;
  
  const data = useMemo(() => {
    const rice = [];
    for (let i = 0; i < riceCount; i++) {
        const r = Math.pow(Math.random(), 0.7) * 1.6;
        const theta = Math.random() * Math.PI * 2;
        rice.push({
            pos: [Math.cos(theta) * r, 1.2 + Math.random() * 0.2, Math.sin(theta) * r],
            color: ['#D2691E', '#CD853F', '#F4A460', '#FFF8DC', '#DAA520'][Math.floor(Math.random() * 5)],
            scale: [0.03, 0.1, 0.03],
            rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]
        });
    }

    const meat = [];
    for (let i = 0; i < meatCount; i++) {
        const r = Math.random() * 1.4;
        const theta = Math.random() * Math.PI * 2;
        meat.push({
            pos: [Math.cos(theta) * r, 1.3, Math.sin(theta) * r],
            color: '#4E2C22',
            scale: [0.35 + Math.random() * 0.1, 0.25 + Math.random() * 0.1, 0.35 + Math.random() * 0.1],
            rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]
        });
    }

    return { rice, meat };
  }, []);

  return (
    <group>
      <mesh position={[0, 1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.75, 32]} />
        <meshStandardMaterial color="#8B4513" roughness={1} />
      </mesh>
      <pointLight position={[0, 1.5, 0]} intensity={1} color="#FF4500" distance={3} />
      {data.rice.map((g, i) => (
        <mesh key={`rice-${i}`} position={g.pos} scale={g.scale} rotation={g.rot}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={g.color} roughness={1} />
        </mesh>
      ))}
      {data.meat.map((m, i) => (
        <mesh key={`meat-${i}`} position={m.pos} scale={m.scale} rotation={m.rot}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={m.color} roughness={0.9} />
        </mesh>
      ))}
      {[...Array(10)].map((_, i) => (
        <mesh key={`chili-${i}`} position={[Math.random() * 2 - 1, 1.45, Math.random() * 2 - 1]} rotation={[0.2, Math.random(), 0.5]}>
           <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
           <meshStandardMaterial color="#228B22" />
        </mesh>
      ))}
    </group>
  );
}

function HandiModel() {
  const points = useMemo(() => {
    const pts = [];
    pts.push(new THREE.Vector2(0, -1));
    pts.push(new THREE.Vector2(1.6, -1));
    pts.push(new THREE.Vector2(2.6, -0.4));
    pts.push(new THREE.Vector2(3, 0.5));
    pts.push(new THREE.Vector2(2.5, 1.2));
    pts.push(new THREE.Vector2(2.1, 1.5));
    pts.push(new THREE.Vector2(2.6, 1.6));
    pts.push(new THREE.Vector2(2.4, 1.7));
    pts.push(new THREE.Vector2(2, 1.6));
    return pts;
  }, []);

  return (
    <mesh castShadow receiveShadow>
      <latheGeometry args={[points, 64]} />
      <meshStandardMaterial color="#2E1A12" roughness={1} metalness={0} side={THREE.DoubleSide} />
    </mesh>
  );
}

function SoftSmoke() {
  const pointsRef = useRef();
  const particleCount = 40;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 1] = 1.6 + Math.random() * 3;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return pos;
  }, []);
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!pointsRef.current) return;
    const posArr = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] += 0.015;
        if (posArr[i * 3 + 1] > 6) posArr[i * 3 + 1] = 1.6;
        posArr[i * 3] += Math.sin(time * 0.5 + i) * 0.005;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={1.5} color="#ffffff" transparent opacity={0.15} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

export default function Biryani3D() {
  return (
    <div className="w-full h-full relative" style={{ minHeight: '600px', backgroundColor: 'transparent' }}>
      <Canvas 
        shadows 
        dpr={[1, 2]} 
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'auto', background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[0, 10, 24]} fov={35} />
        <Suspense fallback={null}>
          <Environment preset="forest" />
          <ambientLight intensity={0.8} />
          <spotLight position={[20, 20, 10]} intensity={2.5} castShadow />
          <pointLight position={[-10, 5, 5]} intensity={1} color="#FF8C00" />
          
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
            <group position={[0, -1, 0]} scale={1.8}>
              <HandiModel />
              <SpicyBiryani />
              <SoftSmoke />
            </group>
          </Float>

          <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={30} blur={3} far={10} />
          
          <OrbitControls 
            enableZoom={false} 
            makeDefault 
            rotateSpeed={1}
            enableDamping
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
