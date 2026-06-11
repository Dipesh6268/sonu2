'use client'

import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Drifting particle field — small red glowing dots in 3D space
 */
function ParticleField({ count = 200 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.04
    ref.current.rotation.x = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ff1e1e"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/**
 * Central distorted glassy sphere — slowly morphs/rotates
 */
function GlassSphere() {
  const ref = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.2
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
  })

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
      <Sphere ref={ref} args={[1.6, 24, 24]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#ff1e1e"
          distort={0.45}
          speed={1.5}
          roughness={0.2}
          metalness={0.7}
          transparent
          opacity={0.18}
          wireframe
        />
      </Sphere>
    </Float>
  )
}

/**
 * Outer wireframe ring
 */
function OuterRing() {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.z = state.clock.elapsedTime * 0.1
    ref.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.2) * 0.15
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[3.2, 0.01, 16, 100]} />
      <meshBasicMaterial color="#ff1e1e" transparent opacity={0.25} />
    </mesh>
  )
}

export default function Hero3D() {
  return (
    <Canvas
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#ff1e1e" />
        <pointLight position={[-5, -3, -5]} intensity={0.6} color="#ff5a5a" />

        <GlassSphere />
        <OuterRing />
        <ParticleField count={220} />
      </Suspense>
    </Canvas>
  )
}
