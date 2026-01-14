import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Scene from "./Component/Scene";
import UI from "./Component/UI";
import "./index.css";

export default function App() {
  return (
    <>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 1, 5], fov: 60 }}
        style={{
          width: "100vw",
          height: "100vh",
          position: "fixed",
          top: 0,
          left: 0,
          background: "#1a1a2e", // Add background color
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <UI />
    </>
  );
}
