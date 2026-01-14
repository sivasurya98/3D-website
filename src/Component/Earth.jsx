import { useRef, useEffect } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import { 
  OrbitControls, 
  Stars, 
  Cloud, 
  useMatcapTexture,
  Float,
  SpotLight,
  Sparkles
} from '@react-three/drei'

export default function Earth() {
  const earthRef = useRef()
  const cloudsRef = useRef()
  
  // Load Earth textures
  const [colorMap, normalMap, specularMap, cloudsMap] = useLoader(TextureLoader, [
    '/textures/earth/earth_daymap.jpg',
    '/textures/earth/earth_normal_map.jpg',
    '/textures/earth/earth_specular_map.jpg',
    '/textures/earth/earth_clouds.jpg'
  ])

  // Auto-rotate Earth
  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime()
    earthRef.current.rotation.y = elapsedTime * 0.15
    cloudsRef.current.rotation.y = elapsedTime * 0.16 // Slightly faster
  })

  return (
    <>
      {/* Ambient Light */}
      <ambientLight intensity={0.2} color="#4cc9f0" />
      
      {/* Main Light */}
      <directionalLight
        position={[20, 10, 5]}
        intensity={1.5}
        color="#ffffff"
        castShadow
      />
      
      {/* Earth */}
      <mesh ref={earthRef} position={[0, 0, 0]} castShadow receiveShadow>
        <sphereGeometry args={[3, 64, 64]} />
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={[0.3, 0.3]}
          specularMap={specularMap}
          shininess={10}
          specular="#ffffff"
        />
        
        {/* Glow Effect */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[3.05, 32, 32]} />
          <meshBasicMaterial
            color="#4cc9f0"
            transparent
            opacity={0.1}
            side={2}
          />
        </mesh>
      </mesh>

      {/* Clouds */}
      <mesh ref={cloudsRef} position={[0, 0, 0]}>
        <sphereGeometry args={[3.02, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>

      {/* Atmosphere Glow */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[3.1, 32, 32]} />
        <meshBasicMaterial
          color="#4cc9f0"
          transparent
          opacity={0.05}
          side={1}
        />
      </mesh>

      {/* Floating Particles */}
      <Sparkles
        count={100}
        scale={8}
        size={0.5}
        speed={0.3}
        color="#4cc9f0"
      />

      {/* Orbiting Satellites/Markers */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[5, 1, 0]}>
          <icosahedronGeometry args={[0.2, 1]} />
          <meshBasicMaterial color="#ff6b6b" />
          <pointLight color="#ff6b6b" intensity={1} distance={5} />
        </mesh>
      </Float>

      {/* Controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        zoomSpeed={0.6}
        panSpeed={0.5}
        rotateSpeed={0.8}
        maxDistance={20}
        minDistance={4}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
    </>
  )
}