import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from "three";

const TechIconCardExperience = ({ model }) => {
  const scene = useGLTF(model.modelPath);

  useEffect(() => {
    if (model.name === "Interactive Developer") {
      scene.scene.traverse((child) => {
        if (child.isMesh && child.name === "Object_5") {
          child.material = new THREE.MeshStandardMaterial({ color: "white" });
        }
      });
    }
  }, [scene]);

  return (
    <Canvas
      frameloop="demand"          // only re-renders when something changes, not every frame
      dpr={[1, 1.5]}              // cap pixel ratio — was using device default (up to 3x on mobile)
      gl={{
        antialias: false,         // saves ~20% GPU cost, barely noticeable at this card size
        powerPreference: "high-performance",
      }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={2} />
      <Environment preset="city" />

      <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
        <group scale={model.scale} rotation={model.rotation}>
          <primitive object={scene.scene} />
        </group>
      </Float>

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
};

// Preload all 5 models up front so they don't stutter on scroll
useGLTF.preload("/models/python-transformed.glb");
useGLTF.preload("/models/react_logo-transformed.glb");
useGLTF.preload("/models/node-transformed.glb");
useGLTF.preload("/models/three.js-transformed.glb");
useGLTF.preload("/models/git-svg-transformed.glb");

export default TechIconCardExperience;