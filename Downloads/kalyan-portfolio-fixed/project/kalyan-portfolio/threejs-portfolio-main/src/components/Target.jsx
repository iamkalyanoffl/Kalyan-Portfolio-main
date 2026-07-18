import { useRef } from 'react';
import * as THREE from 'three';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

/**
 * Target (archery target on a stand).
 *
 * Originally this loaded a remote GLTF model from a third-party Supabase
 * Storage bucket:
 *   https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/target-stand/model.gltf
 *
 * That bucket belonged to someone else's project (not this repo's own
 * storage) and has since been taken down (net::ERR_NAME_NOT_RESOLVED).
 * Because useGLTF() suspends by throwing a promise, and that promise
 * rejected, the rejection propagated past <Suspense> and crashed the
 * whole R3F render tree -> "THREE.WebGLRenderer: Context Lost" -> blank
 * page for the entire site, not just this one mesh.
 *
 * Fix: replace the remote-hosted model with a small procedurally-built
 * target (pole + base + bullseye rings) using plain Three.js primitives.
 * This removes the external dependency entirely -- no network request,
 * no missing-asset risk, nothing to self-host. Visually it reproduces a
 * simple archery target on a stand, matching the original's silhouette
 * and floating idle animation.
 *
 * If you'd rather use a real modeled asset, download a CC-licensed
 * target/stand model (e.g. from Poly Haven or Sketchfab), place the
 * .glb at `public/models/target-stand/model.glb`, and swap this
 * component's body for:
 *   const { scene } = useGLTF('/models/target-stand/model.glb');
 *   ...
 *   <primitive object={scene} />
 * (and add useGLTF.preload('/models/target-stand/model.glb') below).
 */
const Target = (props) => {
  const targetRef = useRef();

  useGSAP(() => {
    if (!targetRef.current) return;
    gsap.to(targetRef.current.position, {
      y: targetRef.current.position.y + 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <group {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5}>
      {/* Support pole */}
      <mesh position={[0, -1.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.05, 0.08, 1.6, 12]} />
        <meshStandardMaterial color="#3a2a1d" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Base */}
      <mesh position={[0, -2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.48, 0.16, 20]} />
        <meshStandardMaterial color="#2a1c12" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Bullseye target face */}
      <group position={[0, 0, 0]}>
        <mesh>
          <circleGeometry args={[0.8, 32]} />
          <meshStandardMaterial color="#f5f5f0" side={THREE.DoubleSide} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.005]}>
          <ringGeometry args={[0.52, 0.66, 32]} />
          <meshStandardMaterial color="#1c1c21" side={THREE.DoubleSide} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <ringGeometry args={[0.26, 0.4, 32]} />
          <meshStandardMaterial color="#3a5cf5" side={THREE.DoubleSide} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#e63946" side={THREE.DoubleSide} roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};

export default Target;
