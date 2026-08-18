'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/* ────────────────── Floating Glass Sphere ────────────────── */
function GlassSphere({
  position,
  radius,
  speed,
}: {
  position: [number, number, number]
  radius: number
  speed: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime() * speed
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.3
    meshRef.current.rotation.x = t * 0.1
    meshRef.current.rotation.z = t * 0.15
  })

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.4}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[radius, 1]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          roughness={0.05}
          metalness={0.1}
          transmission={0.95}
          thickness={1.5}
          ior={1.5}
          transparent
          opacity={0.35}
          envMapIntensity={0.5}
        />
      </mesh>
    </Float>
  )
}

/* ────────────────── Animated Particles ────────────────── */
function Particles({ count = 120 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null)

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const siz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
      siz[i] = Math.random() * 2 + 0.5
    }
    return [pos, siz]
  }, [count])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.02
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.01) * 0.05
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.5}
        color="#60a5fa"
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ────────────────── Main Canvas Scene ────────────────── */
export function WebGLBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.4} />
        <pointLight position={[-3, 2, 4]} intensity={0.3} color="#38bdf8" />
        <pointLight position={[3, -2, 3]} intensity={0.2} color="#818cf8" />

        {/* Glass spheres at different positions */}
        <GlassSphere position={[-2.5, 1.2, -1]} radius={0.6} speed={0.4} />
        <GlassSphere position={[2.8, -0.8, -2]} radius={0.45} speed={0.3} />
        <GlassSphere position={[0.5, 2.0, -1.5]} radius={0.35} speed={0.5} />
        <GlassSphere position={[-1.5, -1.5, -0.5]} radius={0.25} speed={0.6} />

        <Particles count={120} />
      </Canvas>
    </div>
  )
}
