import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import gsap from 'gsap';
import { CharacterModel } from './Character/CharacterModel';

const LightingAndEnv: React.FC = () => {
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const pointLightRef = useRef<THREE.PointLight>(null);

  useEffect(() => {
    // Load HDR environment texture
    const loader = new RGBELoader();
    loader.load('/models/char_enviorment.hdr', (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = 0;
      scene.environmentRotation.set(5.76, 85.85, 1);

      // Animate HDR environment and directional light intensity fade-in (matches reference entry)
      gsap.to(scene, {
        environmentIntensity: 0.64,
        duration: 2,
        ease: 'power2.inOut',
        delay: 0.5,
      });

      if (dirLightRef.current) {
        gsap.to(dirLightRef.current, {
          intensity: 1.0,
          duration: 2,
          ease: 'power2.inOut',
          delay: 0.5,
        });
      }
    });

    return () => {
      scene.environment = null;
    };
  }, [scene]);

  // Adjust point light intensity dynamically based on monitor screen light flicker (matches reference)
  useFrame(() => {
    const screenlight = scene.getObjectByName('screenlight') as any;
    if (screenlight && pointLightRef.current) {
      if (screenlight.material && screenlight.material.opacity > 0.9) {
        pointLightRef.current.intensity = screenlight.material.emissiveIntensity * 20;
      } else {
        pointLightRef.current.intensity = 0;
      }
    }
  });

  return (
    <>
      {/* Reference Directional Light */}
      <directionalLight
        ref={dirLightRef}
        color="#c7a9ff"
        intensity={0}
        position={[-0.47, -0.32, -1]}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
      />

      {/* Reference Point Light */}
      <pointLight
        ref={pointLightRef}
        color="#c2a4ff"
        intensity={0}
        position={[3, 12, 4]}
        castShadow
      />
    </>
  );
};

export const HeroAvatar: React.FC = () => {
  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        // Reference Camera setup: narrow fov, elevated position, custom zoom
        camera={{ position: [0, 13.1, 24.7], fov: 14.5, near: 0.1, far: 1000, zoom: 1.1 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <LightingAndEnv />
          <CharacterModel />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroAvatar;
