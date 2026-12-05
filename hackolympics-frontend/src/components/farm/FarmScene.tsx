'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky, OrbitControls, Html } from '@react-three/drei';
import { FarmGrid } from './FarmGrid';
import { useFarmStore } from '@/store/farmStore';
import type { OrbitControls as OrbitControlsType } from 'three-stdlib';

function LoadingIndicator() {
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        <p className="mt-3 text-slate-700 font-medium">Generating farm...</p>
      </div>
    </Html>
  );
}

export function FarmScene() {
  const { isLoading, farm } = useFarmStore();
  const controlsRef = useRef<OrbitControlsType>(null);
  
  return (
    <div className="w-full h-full" style={{ touchAction: 'none' }}>
      <Canvas
        style={{ touchAction: 'none' }}
        camera={{ position: [10, 10, 14], fov: 50 }}
        gl={{ 
          antialias: true, 
          powerPreference: 'high-performance',
          alpha: false
        }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={['#87ceeb']} />
        
        {/* Sky */}
        <Sky 
          distance={450000}
          sunPosition={[100, 20, 100]}
          turbidity={10}
          rayleigh={0.5}
        />
        
        {/* Lighting */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 15, 10]} intensity={1.2} color="#fff8e7" />
        <hemisphereLight intensity={0.4} groundColor="#8B4513" color="#87ceeb" />
        
        {/* Content */}
        {isLoading || !farm ? (
          <LoadingIndicator />
        ) : (
          <Suspense fallback={<LoadingIndicator />}>
            <FarmGrid />
          </Suspense>
        )}
        
        {/* Orbit Controls - improved settings */}
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={35}
          minPolarAngle={0.2}
          maxPolarAngle={Math.PI / 2.2}
          target={[0, 0, 0]}
          panSpeed={1}
          rotateSpeed={0.8}
          zoomSpeed={1.2}
          enableDamping={true}
          dampingFactor={0.08}
        />
        
        <fog attach="fog" args={['#b8d4e8', 25, 60]} />
      </Canvas>
    </div>
  );
}
