// TutorialScene.tsx
import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// 🟢 Hook: project 3D object to screen position
function useScreenPosition(ref) {
  const { camera, size } = useThree();
  const [pos, setPos] = useState<{ x: number, y: number } | null>(null);

  useFrame(() => {
    if (ref.current) {
      const vector = new THREE.Vector3();
      ref.current.getWorldPosition(vector);
      vector.project(camera);
      const x = (vector.x * 0.5 + 0.5) * size.width;
      const y = (-(vector.y * 0.5) + 0.5) * size.height;
      setPos({ x, y });
    }
  });

  return pos;
}

// 🟢 Tooltip overlay
function Tooltip({
  text,
  position,
}) {
  if (!position) return null;
  return (
    <div
      className="absolute bg-black text-white px-3 py-2 rounded-lg shadow-lg text-sm z-50"
      style={{ top: position.y, left: position.x, transform: "translate(-50%, -120%)" }}
    >
      {text}
    </div>
  );
}

// 🟢 Dummy clickable meshes
function ClickableCube(
  { position, color },
  ref
) {
  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
const ForwardedCube = React.forwardRef(ClickableCube);

// 🟢 Main scene with tutorial logic
function TutorialExperience() {
  const musicRef = useRef<THREE.Mesh>(null);
  const workRef = useRef<THREE.Mesh>(null);
  const aboutRef = useRef<THREE.Mesh>(null);
  const contactRef = useRef<THREE.Mesh>(null);
  const githubRef = useRef<THREE.Mesh>(null);

  const [showTutorial, setShowTutorial] = useState(false);
  const [step, setStep] = useState(0);

  const steps = [
    { ref: musicRef, text: "Click here to play music 🎵" },
    { ref: workRef, text: "Check out my projects here 🚀" },
    { ref: aboutRef, text: "Learn more about me here 👋" },
    { ref: contactRef, text: "Get in touch here ✉️" },
    { ref: githubRef, text: "Visit my GitHub 🔗" },
  ];

  useEffect(() => {
    const seen = localStorage.getItem("seenTutorial");
    if (!seen) {
      setShowTutorial(true);
      localStorage.setItem("seenTutorial", "true");
    }
  }, []);

  const current = steps[step];
  const pos = useScreenPosition(current.ref);

  return (
    <div className="relative w-full h-screen">
      {/* Three.js Scene */}
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />

        <ForwardedCube ref={musicRef} position={[-2, 1, 0]} color="hotpink" />
        <ForwardedCube ref={workRef} position={[-1, -1, 0]} color="orange" />
        <ForwardedCube ref={aboutRef} position={[0, 1, 0]} color="skyblue" />
        <ForwardedCube ref={contactRef} position={[1, -1, 0]} color="limegreen" />
        <ForwardedCube ref={githubRef} position={[2, 1, 0]} color="purple" />
      </Canvas>

      {/* Tutorial Overlay */}
      {showTutorial && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" />
          <Tooltip text={current.text} position={pos} />
          <button
            onClick={() =>
              step < steps.length - 1 ? setStep(step + 1) : setShowTutorial(false)
            }
            className="fixed bottom-10 right-10 z-50 bg-white text-black px-4 py-2 rounded-lg shadow-lg"
          >
            {step < steps.length - 1 ? "Next →" : "Finish"}
          </button>
        </>
      )}
    </div>
  );
}

export default TutorialExperience;
