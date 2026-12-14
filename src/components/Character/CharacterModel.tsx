import React, { useEffect, useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { decryptFile } from './decrypt';
import { typingBoneNames, eyebrowBoneNames } from './boneData';

const filterAnimationTracks = (
  clip: THREE.AnimationClip,
  boneNames: string[]
): THREE.AnimationClip => {
  const filteredTracks = clip.tracks.filter((track) =>
    boneNames.some((boneName) => track.name.includes(boneName))
  );
  return new THREE.AnimationClip(
    clip.name + "_filtered",
    clip.duration,
    filteredTracks
  );
};

export const CharacterModel: React.FC = () => {
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [gltf, setGltf] = useState<any>(null);
  const [isHovering, setIsHovering] = useState(false);

  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const eyebrowActionRef = useRef<THREE.AnimationAction | null>(null);
  const headBoneRef = useRef<THREE.Object3D | null>(null);
  const screenLightRef = useRef<any>(null);
  const nextFlickerTimeRef = useRef<number>(0);
  const targetIntensityRef = useRef<number>(0);
  const prevHoveringRef = useRef(false);

  // Decrypt model on mount
  useEffect(() => {
    decryptFile('/models/character.enc', 'Character3D#@')
      .then((decrypted) => {
        const blob = new Blob([decrypted]);
        const url = URL.createObjectURL(blob);
        setModelUrl(url);
      })
      .catch((err) => {
        console.error('Error decrypting character model:', err);
      });

    return () => {
      if (modelUrl) {
        URL.revokeObjectURL(modelUrl);
      }
    };
  }, []);

  // Load decrypted model using GLTFLoader and DRACOLoader
  useEffect(() => {
    if (!modelUrl) return;

    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      modelUrl,
      (loadedGltf) => {
        setGltf(loadedGltf);
        dracoLoader.dispose();
      },
      undefined,
      (error) => {
        console.error('Error loading GLTF model:', error);
      }
    );
  }, [modelUrl]);

  // Set up animations, bones, and material properties
  useEffect(() => {
    if (!gltf) return;

    const character = gltf.scene;

    // Position feet to ground plane correctly as in reference
    const footR = character.getObjectByName('footR');
    const footL = character.getObjectByName('footL');
    if (footR) footR.position.y = 3.36;
    if (footL) footL.position.y = 3.36;

    // Monitor screen setup to start fully visible
    character.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.frustumCulled = true;
      }
      if (child.name === 'Plane004') {
        child.children.forEach((subChild: any) => {
          if (subChild.material) {
            subChild.material.transparent = true;
            subChild.material.opacity = 1;
            if (subChild.material.name === 'Material.027') {
              subChild.material.color.set('#FFFFFF');
            }
          }
        });
      }
      if (child.name === 'screenlight') {
        child.material.transparent = true;
        child.material.opacity = 1;
        child.material.emissive.set('#C8BFFF');
        screenLightRef.current = child;
      }
    });

    const mixer = new THREE.AnimationMixer(character);
    mixerRef.current = mixer;

    if (gltf.animations && gltf.animations.length > 0) {
      // 1. Play intro animation once
      const introClip = gltf.animations.find((clip: any) => clip.name === 'introAnimation');
      if (introClip) {
        const introAction = mixer.clipAction(introClip);
        introAction.setLoop(THREE.LoopOnce, 1);
        introAction.clampWhenFinished = true;
        introAction.play();
      }

      // 2. Play standard loop animations (key1, key2, key5, key6)
      const clipNames = ['key1', 'key2', 'key5', 'key6'];
      clipNames.forEach((name) => {
        const clip = THREE.AnimationClip.findByName(gltf.animations, name);
        if (clip) {
          const action = mixer.clipAction(clip);
          action.play();
          action.timeScale = 1.2;
        }
      });

      // 3. Play typing animation filtered to arms/hands bones only
      const typingClip = THREE.AnimationClip.findByName(gltf.animations, 'typing');
      if (typingClip) {
        const filteredTypingClip = filterAnimationTracks(typingClip, typingBoneNames);
        const typingAction = mixer.clipAction(filteredTypingClip);
        typingAction.enabled = true;
        typingAction.play();
        typingAction.timeScale = 1.2;
      }

      // 4. Play Blink animation after 2.5s delay
      const blinkClip = gltf.animations.find((clip: any) => clip.name === 'Blink');
      const blinkTimeout = setTimeout(() => {
        if (blinkClip && mixerRef.current) {
          const blinkAction = mixerRef.current.clipAction(blinkClip);
          blinkAction.play().fadeIn(0.5);
        }
      }, 2500);

      // 5. Setup eyebrow browup animation for pointer hover
      const browupClip = THREE.AnimationClip.findByName(gltf.animations, 'browup');
      if (browupClip) {
        const filteredBrowupClip = filterAnimationTracks(browupClip, eyebrowBoneNames);
        const eyebrowAction = mixer.clipAction(filteredBrowupClip);
        eyebrowAction.setLoop(THREE.LoopOnce, 1);
        eyebrowAction.clampWhenFinished = true;
        eyebrowAction.enabled = true;
        eyebrowActionRef.current = eyebrowAction;
      }

      // Expose GLTF Exporter to window
      (window as any).exportAvatarToGLTF = () => {
        const exporter = new GLTFExporter();
        exporter.parse(
          character,
          (result) => {
            const blob = new Blob([result as ArrayBuffer], { type: 'application/octet-stream' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'ayush_avatar.glb';
            link.click();
          },
          (error) => {
            console.error('An error occurred during GLB export:', error);
          },
          { binary: true }
        );
      };

      return () => {
        clearTimeout(blinkTimeout);
        mixer.stopAllAction();
        delete (window as any).exportAvatarToGLTF;
      };
    }
  }, [gltf]);

  // Handle eyebrow animation trigger based on hover state
  useEffect(() => {
    const action = eyebrowActionRef.current;
    if (!action) return;

    if (isHovering && !prevHoveringRef.current) {
      action.reset();
      action.enabled = true;
      action.setEffectiveWeight(4);
      action.fadeIn(0.5).play();
    } else if (!isHovering && prevHoveringRef.current) {
      action.fadeOut(0.6);
    }
    prevHoveringRef.current = isHovering;
  }, [isHovering]);

  // Animation updates (bones rotation, mixer tick, screen flicker)
  useFrame((state, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }

    // 1. Mouse Head Rotation tracking
    if (!headBoneRef.current && gltf) {
      headBoneRef.current = gltf.scene.getObjectByName('spine006') || null;
    }

    if (headBoneRef.current) {
      const mouseX = state.pointer.x;
      const mouseY = state.pointer.y;
      const maxRotation = Math.PI / 6;
      const interpolationX = 0.1;
      const interpolationY = 0.2;

      if (window.scrollY < 200) {
        headBoneRef.current.rotation.y = THREE.MathUtils.lerp(
          headBoneRef.current.rotation.y,
          mouseX * maxRotation,
          interpolationY
        );

        const minRotationX = -0.3;
        const maxRotationX = 0.4;
        let targetX = 0;
        if (mouseY > minRotationX) {
          if (mouseY < maxRotationX) {
            targetX = -mouseY - 0.5 * maxRotation;
          } else {
            targetX = -maxRotation - 0.5 * maxRotation;
          }
        } else {
          targetX = -minRotationX - 0.5 * maxRotation;
        }

        headBoneRef.current.rotation.x = THREE.MathUtils.lerp(
          headBoneRef.current.rotation.x,
          targetX,
          interpolationX
        );
      } else {
        if (window.innerWidth > 1024) {
          headBoneRef.current.rotation.x = THREE.MathUtils.lerp(headBoneRef.current.rotation.x, -0.4, 0.03);
          headBoneRef.current.rotation.y = THREE.MathUtils.lerp(headBoneRef.current.rotation.y, -0.3, 0.03);
        }
      }
    }

    // 2. Emissive screenlight flicker
    if (screenLightRef.current) {
      const elapsed = state.clock.getElapsedTime();
      if (elapsed > nextFlickerTimeRef.current) {
        targetIntensityRef.current = Math.random() * 8;
        nextFlickerTimeRef.current = elapsed + Math.random() * 0.6 + 0.1;
      }
      screenLightRef.current.material.emissiveIntensity = THREE.MathUtils.lerp(
        screenLightRef.current.material.emissiveIntensity,
        targetIntensityRef.current,
        0.15
      );
    }
  });

  if (!gltf) return null;

  return (
    <group
      onPointerOver={() => setIsHovering(true)}
      onPointerOut={() => setIsHovering(false)}
      scale={1}
      position={[0, 0, 0]}
    >
      <primitive object={gltf.scene} />
    </group>
  );
};

export default CharacterModel;
