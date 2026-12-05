'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useFarmStore } from '@/store/farmStore';
import { SEVERITY_COLORS } from '@/lib/mock/constants';

const tempObject = new THREE.Object3D();
const tempColor = new THREE.Color();

export function FarmGridInstanced() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { farm, gridInsights, selectedGrid, hoveredGrid, setSelectedGrid, setHoveredGrid } = useFarmStore();
  
  const gridCount = useMemo(() => {
    if (!farm) return 0;
    return farm.cols * farm.rows;
  }, [farm]);

  const colorArray = useMemo(() => {
    if (!gridInsights) return new Float32Array(0);
    
    const colors = new Float32Array(gridInsights.grids.length * 3);
    
    gridInsights.grids.forEach((grid, i) => {
      let color: string;
      
      // If grid hasn't been analyzed yet, show gray
      if (!grid.hasImage) {
        color = '#4b5563'; // Gray for unanalyzed
      } else if (!grid.disease_detected) {
        color = SEVERITY_COLORS.healthy;
      } else if (grid.severity < 0.7) {
        color = SEVERITY_COLORS.mild;
      } else if (grid.severity < 0.85) {
        color = SEVERITY_COLORS.moderate;
      } else {
        color = SEVERITY_COLORS.severe;
      }
      
      tempColor.set(color);
      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    });
    
    return colors;
  }, [gridInsights]);

  const elevationRef = useRef<Float32Array>(new Float32Array(gridCount));

  useEffect(() => {
    if (!meshRef.current || !farm || !gridInsights) return;
    
    const offsetX = -farm.cols / 2;
    const offsetZ = -farm.rows / 2;
    
    gridInsights.grids.forEach((grid, i) => {
      const x = grid.grid_x + offsetX + 0.5;
      const z = grid.grid_y + offsetZ + 0.5;
      
      tempObject.position.set(x, 0, z);
      tempObject.updateMatrix();
      meshRef.current!.setMatrixAt(i, tempObject.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    if (colorArray.length > 0) {
      const geometry = meshRef.current.geometry;
      geometry.setAttribute('color', new THREE.InstancedBufferAttribute(colorArray, 3));
    }
  }, [farm, gridInsights, colorArray, gridCount]);

  useFrame((_, delta) => {
    if (!meshRef.current || !farm || !gridInsights) return;
    
    const offsetX = -farm.cols / 2;
    const offsetZ = -farm.rows / 2;
    
    let needsUpdate = false;
    
    gridInsights.grids.forEach((grid, i) => {
      const isHovered = hoveredGrid?.x === grid.grid_x && hoveredGrid?.y === grid.grid_y;
      const isSelected = selectedGrid?.grid_x === grid.grid_x && selectedGrid?.grid_y === grid.grid_y;
      
      const targetY = isHovered || isSelected ? 0.15 : 0;
      const currentY = elevationRef.current[i] || 0;
      const newY = THREE.MathUtils.lerp(currentY, targetY, delta * 8);
      
      if (Math.abs(newY - currentY) > 0.001) {
        elevationRef.current[i] = newY;
        
        const x = grid.grid_x + offsetX + 0.5;
        const z = grid.grid_y + offsetZ + 0.5;
        
        tempObject.position.set(x, newY, z);
        tempObject.updateMatrix();
        meshRef.current!.setMatrixAt(i, tempObject.matrix);
        needsUpdate = true;
      }
    });
    
    if (needsUpdate) {
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!farm || !gridInsights) return;
    e.stopPropagation();
    
    const instanceId = e.instanceId;
    if (instanceId !== undefined && instanceId < gridInsights.grids.length) {
      const grid = gridInsights.grids[instanceId];
      setHoveredGrid({ x: grid.grid_x, y: grid.grid_y });
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!farm || !gridInsights) return;
    e.stopPropagation();
    
    const instanceId = e.instanceId;
    if (instanceId !== undefined && instanceId < gridInsights.grids.length) {
      const grid = gridInsights.grids[instanceId];
      setSelectedGrid(grid);
    }
  };

  if (!farm || gridCount === 0) return null;

  return (
    <group>
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, gridCount]}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoveredGrid(null)}
        onClick={handleClick}
      >
        <boxGeometry args={[0.95, 0.1, 0.95]} />
        <meshStandardMaterial vertexColors roughness={0.4} metalness={0.1} />
      </instancedMesh>
      
      <mesh 
        position={[0, -0.1, 0]} 
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[farm.cols + 2, farm.rows + 2]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
    </group>
  );
}
