import { OrbitControls, Environment } from "@react-three/drei";
import Model from "./Modal";

export default function Scene() {
  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />

      {/* 3D Model */}
      <Model />

      {/* Environment & Controls */}
      <Environment preset="sunset" />
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        maxPolarAngle={Math.PI / 2}
        minDistance={2}
        maxDistance={10}
      />

      {/* Grid Helper (optional) */}
      <gridHelper args={[10, 10]} />
    </>
  );
}
