'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { useFarmStore } from '@/store/farmStore';
import type { GridInsight } from '@/types/farm';

// Seeded random
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Get color based on health
function getHealthColor(grid: GridInsight): string {
  if (!grid.disease_detected) return '#4ade80';
  if (grid.severity < 0.7) return '#a3e635';
  if (grid.severity < 0.85) return '#facc15';
  return '#f97316';
}

// Simple plant component - optimized
function Plant({ position, healthColor, isDiseased, severity, seed }: {
  position: [number, number, number];
  healthColor: string;
  isDiseased: boolean;
  severity: number;
  seed: number;
}) {
  const scale = 0.7 + seededRandom(seed) * 0.4;
  const rotation = seededRandom(seed + 100) * Math.PI * 2;
  const height = (isDiseased ? 0.18 - severity * 0.04 : 0.22) * scale;
  const stemColor = isDiseased ? '#4a5d23' : '#2d5016';

  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      {/* Stem */}
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.012, 0.018, height, 4]} />
        <meshLambertMaterial color={stemColor} />
      </mesh>
      {/* Leaves */}
      <mesh position={[0.04, height * 0.4, 0]} rotation={[0, 0, 0.7]}>
        <planeGeometry args={[0.07, 0.1]} />
        <meshLambertMaterial color={healthColor} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.04, height * 0.45, 0]} rotation={[0, 0, -0.7]}>
        <planeGeometry args={[0.065, 0.09]} />
        <meshLambertMaterial color={healthColor} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, height * 0.65, 0.035]} rotation={[0.6, 0, 0]}>
        <planeGeometry args={[0.055, 0.08]} />
        <meshLambertMaterial color={healthColor} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, height * 0.7, -0.035]} rotation={[-0.6, 0, 0]}>
        <planeGeometry args={[0.05, 0.075]} />
        <meshLambertMaterial color={healthColor} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Grid tile component
function GridTile({ grid, position }: { grid: GridInsight; position: [number, number, number] }) {
  const { selectedGrid, hoveredGrid, setSelectedGrid, setHoveredGrid } = useFarmStore();
  
  const isSelected = selectedGrid?.grid_x === grid.grid_x && selectedGrid?.grid_y === grid.grid_y;
  const isHovered = hoveredGrid?.x === grid.grid_x && hoveredGrid?.y === grid.grid_y;
  const healthColor = getHealthColor(grid);
  const seed = grid.grid_x * 1000 + grid.grid_y;

  // 2x2 plant positions
  const plantPositions: [number, number, number][] = useMemo(() => [
    [-0.25, 0.03, -0.25],
    [0.25, 0.03, -0.25],
    [-0.25, 0.03, 0.25],
    [0.25, 0.03, 0.25],
  ], []);

  return (
    <group position={position}>
      {/* Soil */}
      <mesh
        position={[0, isHovered ? 0.02 : 0, 0]}
        onPointerEnter={(e) => {
          e.stopPropagation();
          setHoveredGrid({ x: grid.grid_x, y: grid.grid_y });
          document.body.style.cursor = 'pointer';
        }}
        onPointerLeave={() => {
          setHoveredGrid(null);
          document.body.style.cursor = 'default';
        }}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedGrid(grid);
        }}
      >
        <boxGeometry args={[0.94, 0.05, 0.94]} />
        <meshLambertMaterial color={isHovered ? '#8B5A2B' : '#6B4423'} />
      </mesh>

      {/* Selection ring */}
      {(isSelected || isHovered) && (
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.4, 0.47, 24]} />
          <meshBasicMaterial color={isSelected ? '#fbbf24' : '#60a5fa'} />
        </mesh>
      )}

      {/* Plants */}
      {plantPositions.map((pos, i) => (
        <Plant
          key={i}
          position={pos}
          healthColor={healthColor}
          isDiseased={grid.disease_detected}
          severity={grid.severity}
          seed={seed + i * 17}
        />
      ))}
    </group>
  );
}

export function FarmGrid() {
  const { farm, gridInsights } = useFarmStore();

  const tiles = useMemo(() => {
    if (!farm || !gridInsights) return null;
    
    const offsetX = -farm.cols / 2;
    const offsetZ = -farm.rows / 2;
    
    return gridInsights.grids.map((grid) => (
      <GridTile
        key={`${grid.grid_x}-${grid.grid_y}`}
        grid={grid}
        position={[grid.grid_x + offsetX + 0.5, 0, grid.grid_y + offsetZ + 0.5]}
      />
    ));
  }, [farm, gridInsights]);

  if (!farm || !gridInsights) return null;

  const groundSize = Math.max(farm.cols, farm.rows) + 4;

  return (
    <group>
      {tiles}
      
      {/* Ground */}
      <mesh position={[0, -0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[groundSize, groundSize]} />
        <meshLambertMaterial color="#5c4033" />
      </mesh>

      {/* Farm plot */}
      <mesh position={[0, -0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[farm.cols + 0.3, farm.rows + 0.3]} />
        <meshLambertMaterial color="#7a5a3a" />
      </mesh>
    </group>
  );
}
