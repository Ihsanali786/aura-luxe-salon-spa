import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';

function AnimatedLuxuryGeometry() {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.2;
      meshRef.current.rotation.y = time * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
      {/* Outer Luxury Wireframe Diamond Sphere */}
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshDistortMaterial
          color="#D4AF37"
          roughness={0.1}
          metalness={0.9}
          distort={0.25}
          speed={3}
          wireframe={true}
        />
      </mesh>

      {/* Inner Glowing Crystal Core */}
      <mesh scale={1.0}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#FFF0BD"
          metalness={0.95}
          roughness={0.05}
          emissive="#D4AF37"
          emissiveIntensity={0.4}
        />
      </mesh>
    </Float>
  );
}

export default function SalonModel3D() {
  return (
    <div className="w-full h-[450px] md:h-[550px] relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FFF0BD" />
        <pointLight position={[-10, -10, -5]} intensity={1.0} color="#D4AF37" />

        <AnimatedLuxuryGeometry />

        {/* 3D Gold Dust Sparkles */}
        <Sparkles
          count={100}
          scale={6}
          size={3}
          speed={0.4}
          color="#D4AF37"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={1.5}
        />
      </Canvas>

      {/* Interactive Helper Overlay Badge */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-mono text-gold-400 border border-gold-500/30 flex items-center gap-2 shadow-lg">
        <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
        <span>3D Interactive Luxury Ambiance • Drag to Orbit</span>
      </div>
    </div>
  );
}
