import { useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/**
 * The Forge Arch — ~190 voxel "pixels" that assemble into an architectural portal.
 * The idea behind it: scattered pixels, forged into a considered form.
 * - Assembles bottom-up on load
 * - Voxels near the pointer push forward (tactile, not decorative)
 * - Scrolling away from the hero gently disassembles it again
 */

const S = 0.22; // voxel pitch
const ROWS = 21;
const HALF = 6;

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Voxel {
  target: THREE.Vector3;
  start: THREE.Vector3;
  out: THREE.Vector3;
  spin: THREE.Vector3;
  delay: number;
}

function buildVoxels() {
  const r = rng(9);
  const ceramic: Voxel[] = [];
  const metal: Voxel[] = [];
  for (let ix = -HALF; ix <= HALF; ix++) {
    for (let iy = 0; iy < ROWS; iy++) {
      for (let iz = 0; iz < 2; iz++) {
        const y = iy + 0.5;
        const opening = (Math.abs(ix) <= 3 && y < 12) || Math.hypot(ix, y - 12) < 3.75;
        if (opening) continue;
        const target = new THREE.Vector3(ix * S, iy * S - (ROWS * S) / 2 + S / 2, (iz - 0.5) * S);
        const dir = new THREE.Vector3(r() - 0.5, r() - 0.3, r() - 0.2).normalize();
        const v: Voxel = {
          target,
          start: target.clone().add(dir.clone().multiplyScalar(3.5 + r() * 3)),
          out: target.clone().setZ(target.z + 0.6).normalize().multiplyScalar(0.6 + r() * 1.6),
          spin: new THREE.Vector3(r() * 6 - 3, r() * 6 - 3, r() * 6 - 3),
          delay: (iy / ROWS) * 0.9 + r() * 0.35,
        };
        (r() < 0.05 ? metal : ceramic).push(v);
      }
    }
  }
  return { ceramic, metal };
}

const easeOut = (k: number) => 1 - Math.pow(1 - k, 4);

function Arch({ progress, still }: { progress: MutableRefObject<number>; still: boolean }) {
  const { ceramic, metal } = useMemo(buildVoxels, []);
  const group = useRef<THREE.Group>(null);
  const meshA = useRef<THREE.InstancedMesh>(null);
  const meshB = useRef<THREE.InstancedMesh>(null);
  const time = useRef(still ? 10 : 0);
  const push = useMemo(() => ({ a: new Float32Array(ceramic.length), b: new Float32Array(metal.length) }), [ceramic, metal]);
  const tmp = useMemo(
    () => ({ o: new THREE.Object3D(), p: new THREE.Vector3(), ray: new THREE.Vector3(), local: new THREE.Vector3() }),
    [],
  );

  useFrame((state, dt) => {
    const d = Math.min(dt, 1 / 30);
    if (!still) time.current += d;
    const t = time.current;
    const g = group.current;
    if (!g) return;
    const ex = progress.current;

    // pointer → world point on the z=0 plane → group-local space
    const cam = state.camera;
    tmp.ray.set(state.pointer.x, state.pointer.y, 0.5).unproject(cam).sub(cam.position).normalize();
    const dist = -cam.position.z / tmp.ray.z;
    tmp.local.copy(cam.position).addScaledVector(tmp.ray, dist);
    g.worldToLocal(tmp.local);
    const pointerLive = state.pointer.x !== 0 || state.pointer.y !== 0;

    const update = (mesh: THREE.InstancedMesh | null, list: Voxel[], pushArr: Float32Array, scale: number) => {
      if (!mesh) return;
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        const k = THREE.MathUtils.clamp((t - v.delay) / 1.5, 0, 1);
        const e = easeOut(k);
        tmp.p.lerpVectors(v.start, v.target, e);
        const dd = Math.hypot(tmp.p.x - tmp.local.x, tmp.p.y - tmp.local.y);
        const f = pointerLive && k === 1 ? Math.max(0, 1 - dd / 0.8) : 0;
        pushArr[i] += (f * f * 0.55 - pushArr[i]) * Math.min(1, d * 7);
        tmp.p.z += pushArr[i];
        tmp.p.addScaledVector(v.out, ex * 2.2);
        const idle = still ? 0 : Math.sin(t * 0.9 + v.delay * 9) * 0.012 * e;
        tmp.p.y += idle;
        const spin = 1 - e + ex * 0.8;
        tmp.o.position.copy(tmp.p);
        tmp.o.rotation.set(v.spin.x * spin + pushArr[i] * 1.2, v.spin.y * spin, v.spin.z * spin);
        tmp.o.scale.setScalar(scale * (0.25 + 0.75 * e) * (1 - ex * 0.35));
        tmp.o.updateMatrix();
        mesh.setMatrixAt(i, tmp.o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
    update(meshA.current, ceramic, push.a, S * 0.9);
    update(meshB.current, metal, push.b, S * 0.9);

    const ty = -0.42 + state.pointer.x * 0.22 + ex * 0.9;
    const tx = 0.06 - state.pointer.y * 0.08;
    g.rotation.y += (ty - g.rotation.y) * Math.min(1, d * 3);
    g.rotation.x += (tx - g.rotation.x) * Math.min(1, d * 3);
  });

  return (
    <group ref={group} position={[0, 0.15, 0]}>
      <instancedMesh ref={meshA} args={[undefined, undefined, ceramic.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial color="#F4EFE7" roughness={0.38} clearcoat={0.6} clearcoatRoughness={0.3} envMapIntensity={0.9} />
      </instancedMesh>
      <instancedMesh ref={meshB} args={[undefined, undefined, metal.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#C8AD86" metalness={0.45} roughness={0.3} envMapIntensity={1.6} />
      </instancedMesh>
    </group>
  );
}

export default function ForgeArch({
  progress,
  active,
  still,
}: {
  progress: MutableRefObject<number>;
  active: boolean;
  still: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.1, 12.5], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[-4, 6, 5]} intensity={2.2} color="#FFF8EE" />
      <directionalLight position={[5, -2, 3]} intensity={0.35} color="#C9B79F" />
      <Arch progress={progress} still={still} />
      <ContactShadows position={[0, -2.25, 0]} opacity={0.32} scale={9} blur={2.6} far={3} resolution={512} color="#4a3f33" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} position={[-3, 3, 4]} scale={[4, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[4, 1, 2]} scale={[2, 4, 1]} color="#F3E6D2" />
        <Lightformer form="ring" intensity={0.8} position={[0, 5, -4]} scale={3} color="#ffffff" />
      </Environment>
    </Canvas>
  );
}
