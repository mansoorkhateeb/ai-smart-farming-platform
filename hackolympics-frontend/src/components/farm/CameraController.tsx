'use client';

import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useFarmStore } from '@/store/farmStore';

export function CameraController() {
  const { camera } = useThree();
  const { farm, cameraTarget, selectedGrid } = useFarmStore();
  const controlsRef = useRef<any>(null);
  const targetPosition = useRef(new THREE.Vector3(0, 8, 12));
  const isAnimating = useRef(false);

  // Initialize camera position based on farm size
  useEffect(() => {
    if (farm && !cameraTarget) {
      const distance = Math.max(farm.cols, farm.rows) * 0.7;
      camera.position.set(distance * 0.3, distance * 0.5, distance * 0.8);
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0);
        controlsRef.current.update();
      }
    }
  }, [farm, camera, cameraTarget]);

  // Animate camera to selected grid
  useFrame((_, delta) => {
    if (cameraTarget && controlsRef.current) {
      isAnimating.current = true;
      
      // Smoothly move camera to look at selected grid
      const targetLookAt = new THREE.Vector3(cameraTarget.x, 0, cameraTarget.z - 3);
      targetPosition.current.set(cameraTarget.x, cameraTarget.y + 2, cameraTarget.z + 3);
      
      camera.position.lerp(targetPosition.current, delta * 3);
      controlsRef.current.target.lerp(targetLookAt, delta * 3);
      controlsRef.current.update();
      
      // Check if animation is complete
      if (camera.position.distanceTo(targetPosition.current) < 0.1) {
        isAnimating.current = false;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={true}
      enableZoom={true}
      enableRotate={true}
      minDistance={3}
      maxDistance={30}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 2 - 0.1}
      dampingFactor={0.05}
      enableDamping={true}
      rotateSpeed={0.5}
      panSpeed={0.8}
      zoomSpeed={1}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN
      }}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
      }}
    />
  );
}
