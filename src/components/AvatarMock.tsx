import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

export const AvatarMock: React.FC = () => {
  // References for bone/group transformations
  const torsoRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const leftEyelidRef = useRef<THREE.Mesh>(null);
  const rightEyelidRef = useRef<THREE.Mesh>(null);

  // Blinking state control
  const [blinkState, setBlinkState] = useState({ active: false, progress: 0 });

  // Expose export function to window for the UI trigger button
  useEffect(() => {
    (window as any).exportAvatarToGLTF = () => {
      if (!torsoRef.current) return;
      const exporter = new GLTFExporter();
      exporter.parse(
        torsoRef.current,
        (gltf) => {
          const blob = new Blob([gltf as ArrayBuffer], { type: 'application/octet-stream' });
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = 'ayush_avatar.glb';
          link.click();
        },
        (error) => {
          console.error('An error occurred during GLB export:', error);
        },
        { binary: true } // Export as binary GLB
      );
    };

    return () => {
      delete (window as any).exportAvatarToGLTF;
    };
  }, []);

  // Frame animation loop
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // 1. Organic Breathing loop (Sine wave translations on spine and neck)
    if (torsoRef.current) {
      torsoRef.current.position.y = Math.sin(t * 1.8) * 0.02 - 0.45;
      torsoRef.current.rotation.x = Math.sin(t * 1.8) * 0.01;
      torsoRef.current.rotation.z = Math.cos(t * 1.5) * 0.005;
    }
    if (neckRef.current) {
      neckRef.current.rotation.x = Math.sin(t * 1.8) * 0.008;
    }

    // 2. Mouse Tracking (Smooth interpolation)
    const pointer = state.pointer; // Mouse normalized coordinates (-1 to +1)
    
    // Head rotations (clamped to natural thresholds)
    const targetHeadY = pointer.x * 0.35;
    const targetHeadX = -pointer.y * 0.25;
    
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetHeadY, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetHeadX, 0.08);
    }

    // Eyes tracking cursor (with slightly higher responsiveness)
    const targetEyeY = pointer.x * 0.4;
    const targetEyeX = -pointer.y * 0.3;
    
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.rotation.y = THREE.MathUtils.lerp(leftEyeRef.current.rotation.y, targetEyeY, 0.15);
      leftEyeRef.current.rotation.x = THREE.MathUtils.lerp(leftEyeRef.current.rotation.x, targetEyeX, 0.15);
      
      rightEyeRef.current.rotation.y = THREE.MathUtils.lerp(rightEyeRef.current.rotation.y, targetEyeY, 0.15);
      rightEyeRef.current.rotation.x = THREE.MathUtils.lerp(rightEyeRef.current.rotation.x, targetEyeX, 0.15);
    }

    // 3. Eyelids Blinking cycle
    // Random blink trigger
    if (!blinkState.active && Math.random() < 0.005) {
      setBlinkState({ active: true, progress: 0 });
    }

    if (blinkState.active) {
      const nextProgress = blinkState.progress + 0.2;
      if (nextProgress >= Math.PI) {
        // Blink finished
        setBlinkState({ active: false, progress: 0 });
        if (leftEyelidRef.current && rightEyelidRef.current) {
          leftEyelidRef.current.scale.y = 1;
          rightEyelidRef.current.scale.y = 1;
        }
      } else {
        // Eyelid closing-opening scale Y
        setBlinkState(prev => ({ ...prev, progress: nextProgress }));
        const scaleVal = Math.max(0.01, 1 - Math.sin(nextProgress));
        if (leftEyelidRef.current && rightEyelidRef.current) {
          leftEyelidRef.current.scale.y = scaleVal;
          rightEyelidRef.current.scale.y = scaleVal;
        }
      }
    }
  });

  // Material Palette (PBR Materials matching image reference)
  const skinColor = '#F2C8AC';
  const hairColor = '#191512';
  const eyeColor = '#462F24';
  const hoodieColor = '#121212';

  const skinMaterial = new THREE.MeshStandardMaterial({
    color: skinColor,
    roughness: 0.5,
    metalness: 0.05,
    bumpScale: 0.02,
  });

  const hairMaterial = new THREE.MeshStandardMaterial({
    color: hairColor,
    roughness: 0.8,
    metalness: 0.05,
  });

  const eyeWhiteMaterial = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.05,
    metalness: 0.1,
  });

  const irisMaterial = new THREE.MeshStandardMaterial({
    color: eyeColor,
    roughness: 0.1,
    metalness: 0.1,
  });

  const pupilMaterial = new THREE.MeshStandardMaterial({
    color: '#050505',
    roughness: 0.05,
    metalness: 0.0,
  });

  const hoodieMaterial = new THREE.MeshStandardMaterial({
    color: hoodieColor,
    roughness: 0.85,
    metalness: 0.02,
  });

  return (
    <group ref={torsoRef} position={[0, -0.45, 0]}>
      {/* ==========================================
          1. BODY / OUTFIT (Black Hoodie)
          ========================================== */}
      {/* Torso */}
      <mesh castShadow receiveShadow material={hoodieMaterial}>
        <cylinderGeometry args={[0.55, 0.7, 1.0, 32]} />
      </mesh>

      {/* Hood Torus Collar */}
      <mesh castShadow position={[0, 0.45, 0]} rotation={[Math.PI / 2.2, 0, 0]} material={hoodieMaterial}>
        <torusGeometry args={[0.3, 0.14, 16, 32]} />
      </mesh>

      {/* Shoulders / Arms */}
      <mesh castShadow position={[-0.6, -0.1, 0]} rotation={[0, 0, 0.35]} material={hoodieMaterial}>
        <cylinderGeometry args={[0.2, 0.18, 0.7, 16]} />
      </mesh>
      <mesh castShadow position={[0.6, -0.1, 0]} rotation={[0, 0, -0.35]} material={hoodieMaterial}>
        <cylinderGeometry args={[0.2, 0.18, 0.7, 16]} />
      </mesh>

      {/* Hands (stylized skin spheres) */}
      <mesh castShadow position={[-0.7, -0.4, 0.1]} material={skinMaterial}>
        <sphereGeometry args={[0.13, 16, 16]} />
      </mesh>
      <mesh castShadow position={[0.7, -0.4, 0.1]} material={skinMaterial}>
        <sphereGeometry args={[0.13, 16, 16]} />
      </mesh>

      {/* Apple Watch (Left Wrist) */}
      <group position={[-0.7, -0.32, 0.08]} rotation={[0, 0, 0.35]}>
        {/* Strap */}
        <mesh material={new THREE.MeshStandardMaterial({ color: '#222222', roughness: 0.6 })}>
          <torusGeometry args={[0.14, 0.025, 8, 16]} />
        </mesh>
        {/* Watch Body */}
        <mesh position={[0, 0.15, 0]} material={new THREE.MeshStandardMaterial({ color: '#111111', metalness: 0.8, roughness: 0.2 })}>
          <boxGeometry args={[0.07, 0.07, 0.05]} />
        </mesh>
      </group>

      {/* ==========================================
          2. NECK (Joint)
          ========================================== */}
      <group ref={neckRef} position={[0, 0.45, 0]}>
        <mesh castShadow receiveShadow material={skinMaterial}>
          <cylinderGeometry args={[0.15, 0.16, 0.3, 16]} />
        </mesh>

        {/* ==========================================
            3. HEAD (Proportions scaled 120%)
            ========================================== */}
        <group ref={headRef} position={[0, 0.35, 0]} scale={[1.2, 1.2, 1.2]}>
          {/* Main Skull shape */}
          <mesh castShadow receiveShadow material={skinMaterial}>
            <sphereGeometry args={[0.34, 32, 32]} />
          </mesh>

          {/* Ears */}
          <mesh castShadow position={[-0.34, 0.02, -0.05]} rotation={[0, 0.1, -0.15]} material={skinMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
          <mesh castShadow position={[0.34, 0.02, -0.05]} rotation={[0, -0.1, 0.15]} material={skinMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>

          {/* Stylized Pixar Nose */}
          <mesh castShadow position={[0, -0.02, 0.33]} rotation={[0.15, 0, 0]} material={skinMaterial}>
            <sphereGeometry args={[0.052, 16, 16]} />
          </mesh>

          {/* ==========================================
              EYES & EYELIDS (Blended tracking)
              ========================================== */}
          {/* Left Eye Joint */}
          <group ref={leftEyeRef} position={[-0.12, 0.06, 0.28]}>
            <group scale={[0.14, 0.14, 0.14]}>
              {/* Eyeball */}
              <mesh castShadow material={eyeWhiteMaterial}>
                <sphereGeometry args={[0.6, 24, 24]} />
              </mesh>
              {/* Iris */}
              <mesh position={[0, 0, 0.46]} material={irisMaterial}>
                <sphereGeometry args={[0.32, 16, 16]} />
              </mesh>
              {/* Pupil */}
              <mesh position={[0, 0, 0.58]} material={pupilMaterial}>
                <sphereGeometry args={[0.18, 16, 16]} />
              </mesh>
              {/* Glint Highlight */}
              <mesh position={[0.12, 0.12, 0.62]} material={eyeWhiteMaterial}>
                <sphereGeometry args={[0.05, 8, 8]} />
              </mesh>
            </group>
          </group>

          {/* Right Eye Joint */}
          <group ref={rightEyeRef} position={[0.12, 0.06, 0.28]}>
            <group scale={[0.14, 0.14, 0.14]}>
              {/* Eyeball */}
              <mesh castShadow material={eyeWhiteMaterial}>
                <sphereGeometry args={[0.6, 24, 24]} />
              </mesh>
              {/* Iris */}
              <mesh position={[0, 0, 0.46]} material={irisMaterial}>
                <sphereGeometry args={[0.32, 16, 16]} />
              </mesh>
              {/* Pupil */}
              <mesh position={[0, 0, 0.58]} material={pupilMaterial}>
                <sphereGeometry args={[0.18, 16, 16]} />
              </mesh>
              {/* Glint Highlight */}
              <mesh position={[0.12, 0.12, 0.62]} material={eyeWhiteMaterial}>
                <sphereGeometry args={[0.05, 8, 8]} />
              </mesh>
            </group>
          </group>

          {/* Eyelids (Blinking masks) */}
          <mesh ref={leftEyelidRef} position={[-0.12, 0.17, 0.295]} material={skinMaterial}>
            <boxGeometry args={[0.13, 0.065, 0.01]} />
          </mesh>
          <mesh ref={rightEyelidRef} position={[0.12, 0.17, 0.295]} material={skinMaterial}>
            <boxGeometry args={[0.13, 0.065, 0.01]} />
          </mesh>

          {/* ==========================================
              FACIAL STYLING (Eyebrows, beard & moustache)
              ========================================== */}
          {/* Eyebrows (Torus curves) */}
          <mesh position={[-0.13, 0.15, 0.31]} rotation={[0, 0.1, -0.05]} material={hairMaterial}>
            <torusGeometry args={[0.06, 0.015, 6, 16, Math.PI]} />
          </mesh>
          <mesh position={[0.13, 0.15, 0.31]} rotation={[0, -0.1, 0.05]} material={hairMaterial}>
            <torusGeometry args={[0.06, 0.015, 6, 16, Math.PI]} />
          </mesh>

          {/* Moustache (Curved arcs) */}
          <mesh position={[-0.05, -0.08, 0.325]} rotation={[0, 0, -0.2]} material={hairMaterial}>
            <capsuleGeometry args={[0.015, 0.06, 4, 8]} />
          </mesh>
          <mesh position={[0.05, -0.08, 0.325]} rotation={[0, 0, 0.2]} material={hairMaterial}>
            <capsuleGeometry args={[0.015, 0.06, 4, 8]} />
          </mesh>

          {/* Goatee (Chin beard & soul patch) */}
          {/* Soul patch */}
          <mesh position={[0, -0.13, 0.33]} material={hairMaterial}>
            <boxGeometry args={[0.03, 0.03, 0.01]} />
          </mesh>
          {/* Chin beard */}
          <mesh position={[0, -0.19, 0.3]} rotation={[0.2, 0, 0]} material={hairMaterial}>
            <capsuleGeometry args={[0.04, 0.03, 4, 8]} />
          </mesh>

          {/* ==========================================
              4. HAIR (Textured Top volume & Side Fades)
              ========================================== */}
          {/* Side Fade Base */}
          <mesh castShadow position={[0, 0.15, -0.05]} material={hairMaterial}>
            <sphereGeometry args={[0.345, 16, 16]} />
          </mesh>

          {/* Textured locks layered on top */}
          <group position={[0, 0.24, 0]}>
            {/* Front Lock */}
            <mesh castShadow position={[0, 0.11, 0.14]} rotation={[0.2, 0.2, -0.15]} material={hairMaterial}>
              <sphereGeometry args={[0.15, 12, 12]} />
            </mesh>
            {/* Center Lock */}
            <mesh castShadow position={[-0.05, 0.14, 0.05]} rotation={[0.1, 0, -0.1]} material={hairMaterial}>
              <sphereGeometry args={[0.16, 12, 12]} />
            </mesh>
            {/* Top Back Lock */}
            <mesh castShadow position={[0.05, 0.12, -0.08]} rotation={[-0.15, 0, 0.15]} material={hairMaterial}>
              <sphereGeometry args={[0.16, 12, 12]} />
            </mesh>
            {/* Extra textured spikes on top (matching photo waves) */}
            <mesh castShadow position={[0.08, 0.16, 0.08]} rotation={[0.3, -0.1, 0.2]} material={hairMaterial}>
              <capsuleGeometry args={[0.08, 0.1, 4, 8]} />
            </mesh>
            <mesh castShadow position={[-0.09, 0.15, 0.1]} rotation={[0.2, 0.3, -0.25]} material={hairMaterial}>
              <capsuleGeometry args={[0.07, 0.1, 4, 8]} />
            </mesh>
            <mesh castShadow position={[0, 0.17, -0.02]} rotation={[0, 0.15, -0.1]} material={hairMaterial}>
              <capsuleGeometry args={[0.085, 0.12, 4, 8]} />
            </mesh>
          </group>

        </group>
      </group>
    </group>
  );
};
export default AvatarMock;
