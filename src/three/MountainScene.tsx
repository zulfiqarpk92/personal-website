import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SNOW_LINE, SUMMIT, Z_END, Z_START, fbm, heightAt, valleyX } from './terrain';

// ---------- shared scroll progress (0 at the top of the page, 1 at the bottom) ----------

const progress = { target: 0, current: 0 };

function readScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

// ---------- time of day palette, keyed by progress ----------

const SKY_KEYS: { t: number; top: string; bottom: string; sun: string; sunI: number }[] = [
  { t: 0.0, top: '#1b2850', bottom: '#f0a77c', sun: '#ffc09a', sunI: 2.6 },
  { t: 0.3, top: '#2f6fb3', bottom: '#cfe3f2', sun: '#fff4e0', sunI: 2.4 },
  { t: 0.65, top: '#33427a', bottom: '#f39a64', sun: '#ff9a5a', sunI: 1.9 },
  { t: 1.0, top: '#03050f', bottom: '#1a2350', sun: '#8aa2ff', sunI: 0.55 },
];

const tmpA = new THREE.Color();
const tmpB = new THREE.Color();

function samplePalette(t: number) {
  let i = 0;
  while (i < SKY_KEYS.length - 2 && t > SKY_KEYS[i + 1].t) i++;
  const a = SKY_KEYS[i];
  const b = SKY_KEYS[i + 1];
  const k = THREE.MathUtils.clamp((t - a.t) / (b.t - a.t), 0, 1);
  return {
    top: tmpA.set(a.top).lerp(tmpB.set(b.top), k).clone(),
    bottom: tmpA.set(a.bottom).lerp(tmpB.set(b.bottom), k).clone(),
    sun: tmpA.set(a.sun).lerp(tmpB.set(b.sun), k).clone(),
    sunI: THREE.MathUtils.lerp(a.sunI, b.sunI, k),
  };
}

// ---------- camera path ----------

const SUMMIT_X = valleyX(SUMMIT.z) + SUMMIT.x;
const SUMMIT_TOP = new THREE.Vector3(SUMMIT_X, heightAt(SUMMIT_X, SUMMIT.z), SUMMIT.z);
const SUMMIT_VIEW = new THREE.Vector3(SUMMIT_X + 70, SUMMIT_TOP.y + 35, SUMMIT.z + 210);
const tmpV = new THREE.Vector3();

/** highest ground along the next stretch of the route, so the camera never clips a ridge */
function clearance(x: number, z: number) {
  let h = -Infinity;
  for (let d = 0; d <= 60; d += 10) {
    const zz = z - d;
    h = Math.max(h, heightAt(valleyX(zz), zz), heightAt(x, zz));
  }
  return h;
}

function cameraAt(t: number, out: THREE.Vector3, look: THREE.Vector3) {
  const z = THREE.MathUtils.lerp(Z_START, Z_END, t);
  const x = valleyX(z);
  const y = Math.max(heightAt(x, z) + 42 + t * 40, clearance(x, z) + 22);
  out.set(x, y, z);

  const az = z - 160;
  const ax = valleyX(az);
  look.set(ax, Math.max(y - 14, heightAt(ax, az) + 55), az);

  // in the last stretch, glide out to a ledge facing the summit under the stars
  const s = THREE.MathUtils.smoothstep(t, 0.7, 1);
  out.lerp(SUMMIT_VIEW, s);
  look.lerp(tmpV.copy(SUMMIT_TOP).setY(SUMMIT_TOP.y + 30), s);
}

// ---------- terrain mesh ----------

function Terrain({ detail }: { detail: number }) {
  const geometry = useMemo(() => {
    const width = 900;
    const depth = 1000;
    const g = new THREE.PlaneGeometry(width, depth, Math.round(detail * 0.9), detail).toNonIndexed();
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0, -depth / 2 + 160);

    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, heightAt(pos.getX(i), pos.getZ(i)));
    }

    // one colour per triangle for a faceted, low-poly look
    const colors = new Float32Array(pos.count * 3);
    const grass = new THREE.Color('#2f4d33');
    const forest = new THREE.Color('#1f3a2c');
    const rock = new THREE.Color('#5e554b');
    const scree = new THREE.Color('#867c71');
    const snow = new THREE.Color('#eef3f8');
    const c = new THREE.Color();
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const d = new THREE.Vector3();
    const n = new THREE.Vector3();

    for (let i = 0; i < pos.count; i += 3) {
      a.fromBufferAttribute(pos, i);
      b.fromBufferAttribute(pos, i + 1);
      d.fromBufferAttribute(pos, i + 2);
      n.subVectors(d, b).cross(new THREE.Vector3().subVectors(a, b)).normalize();
      const y = (a.y + b.y + d.y) / 3;
      const cz = (a.z + b.z + d.z) / 3;
      const steep = 1 - Math.abs(n.y);
      const jitter = fbm(a.x * 0.08, a.z * 0.08, 2) * 0.12;
      const snowLine = SNOW_LINE + fbm(a.x * 0.02, cz * 0.02, 2) * 40;

      if (y > snowLine && steep < 0.55) c.copy(snow);
      else if (y > snowLine - 40) c.copy(scree).lerp(snow, steep < 0.4 ? 0.35 : 0);
      else if (steep > 0.45) c.copy(rock);
      else c.copy(forest).lerp(grass, jitter * 4);

      c.offsetHSL(0, 0, jitter - 0.06);
      for (let k = 0; k < 3; k++) c.toArray(colors, (i + k) * 3);
    }

    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [detail]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors flatShading roughness={0.95} metalness={0} />
    </mesh>
  );
}

// ---------- sky dome with a gradient that follows the time of day ----------

function Sky() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color() },
          bottom: { value: new THREE.Color() },
        },
        vertexShader: /* glsl */ `
          varying vec3 vPos;
          void main() {
            vPos = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 top;
          uniform vec3 bottom;
          varying vec3 vPos;
          void main() {
            float h = clamp(vPos.y * 1.6 + 0.08, 0.0, 1.0);
            gl_FragColor = vec4(mix(bottom, top, pow(h, 0.7)), 1.0);
          }
        `,
      }),
    [],
  );

  const ref = useRef<THREE.Mesh>(null);
  const { camera, scene } = useThree();

  useFrame(() => {
    const p = samplePalette(progress.current);
    material.uniforms.top.value.copy(p.top);
    material.uniforms.bottom.value.copy(p.bottom);
    if (scene.fog) (scene.fog as THREE.Fog).color.copy(p.bottom);
    ref.current?.position.copy(camera.position);
  });

  return (
    <mesh ref={ref} material={material} renderOrder={-1}>
      <sphereGeometry args={[1400, 32, 16]} />
    </mesh>
  );
}

// ---------- stars that fade in near the summit ----------

function Stars({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random() * 0.92 + 0.02;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(1 - v);
      const r = 1200;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count]);

  const { camera } = useThree();
  useFrame(() => {
    if (!ref.current) return;
    ref.current.position.copy(camera.position);
    const m = ref.current.material as THREE.PointsMaterial;
    m.opacity = THREE.MathUtils.smoothstep(progress.current, 0.7, 0.98);
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={2.2} sizeAttenuation={false} color="#ffffff" transparent opacity={0} fog={false} depthWrite={false} />
    </points>
  );
}

// ---------- low-poly clouds ----------

function Clouds() {
  const group = useRef<THREE.Group>(null);
  const clouds = useMemo(() => {
    const list: { pos: [number, number, number]; puffs: [number, number, number, number][] }[] = [];
    for (let i = 0; i < 14; i++) {
      const z = THREE.MathUtils.lerp(40, -760, i / 13) + (Math.random() - 0.5) * 40;
      const side = i % 2 === 0 ? -1 : 1;
      const x = valleyX(z) + side * (110 + Math.random() * 180);
      const y = heightAt(valleyX(z), z) + 120 + Math.random() * 80;
      const puffs: [number, number, number, number][] = [];
      const n = 4 + Math.floor(Math.random() * 4);
      for (let j = 0; j < n; j++) {
        puffs.push([(j - n / 2) * 9 + Math.random() * 4, Math.random() * 5, Math.random() * 10 - 5, 7 + Math.random() * 7]);
      }
      list.push({ pos: [x, y, z], puffs });
    }
    return list;
  }, []);

  useFrame((_, dt) => {
    group.current?.children.forEach((c, i) => {
      c.position.x += dt * (1.5 + (i % 3));
      if (c.position.x > 500) c.position.x = -500;
    });
  });

  return (
    <group ref={group}>
      {clouds.map((c, i) => (
        <group key={i} position={c.pos}>
          {c.puffs.map(([x, y, z, r], j) => (
            <mesh key={j} position={[x, y, z]} scale={[r, r * 0.7, r]}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color="#ffffff" flatShading roughness={1} transparent opacity={0.92} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

// ---------- camp flags along the route ----------

const FLAG_COLORS = ['#f97316', '#facc15', '#22c55e', '#38bdf8', '#e11d48'];

function Flags({ count }: { count: number }) {
  const flags = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const t = 0.1 + (i / Math.max(1, count - 1)) * 0.78;
        const z = THREE.MathUtils.lerp(Z_START, Z_END, t) - 70;
        const x = valleyX(z) + (i % 2 === 0 ? 16 : -16);
        return { x, y: heightAt(x, z), z, color: FLAG_COLORS[i % FLAG_COLORS.length] };
      }),
    [count],
  );

  const cloths = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    cloths.current.forEach((m, i) => {
      if (m) m.rotation.y = Math.sin(clock.elapsedTime * 3 + i) * 0.25;
    });
  });

  return (
    <>
      {flags.map((f, i) => (
        <group key={i} position={[f.x, f.y, f.z]}>
          <mesh position={[0, 6, 0]}>
            <cylinderGeometry args={[0.18, 0.22, 12, 6]} />
            <meshStandardMaterial color="#e5e7eb" />
          </mesh>
          <group ref={(m) => { cloths.current[i] = m; }} position={[0, 10.5, 0]}>
            <mesh position={[2.4, 0, 0]}>
              <boxGeometry args={[4.8, 2.8, 0.1]} />
              <meshStandardMaterial color={f.color} emissive={f.color} emissiveIntensity={0.35} />
            </mesh>
          </group>
          <pointLight position={[0, 4, 0]} color={f.color} intensity={30} distance={40} />
        </group>
      ))}
    </>
  );
}

// ---------- camera + lights driven by scroll ----------

function Rig() {
  const { camera, pointer } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  useFrame((_, dt) => {
    const k = reduced ? 1 : 1 - Math.exp(-dt * 3.5);
    progress.current += (progress.target - progress.current) * k;
    const t = progress.current;

    cameraAt(t, pos, look);
    if (!reduced) {
      pos.x += pointer.x * 4;
      pos.y += pointer.y * 2;
    }
    camera.position.copy(pos);
    camera.lookAt(look);

    const p = samplePalette(t);
    if (sun.current) {
      sun.current.color.copy(p.sun);
      sun.current.intensity = p.sunI;
      // the sun arcs across the sky as the day goes on
      const a = THREE.MathUtils.lerp(0.25, Math.PI - 0.15, t);
      sun.current.position.set(pos.x + Math.cos(a) * 300, pos.y + Math.sin(a) * 220 + 40, pos.z - 200);
      sun.current.target.position.copy(look);
      sun.current.target.updateMatrixWorld();
    }
    if (hemi.current) {
      hemi.current.color.copy(p.top);
      hemi.current.groundColor.set('#1c2a22');
      hemi.current.intensity = THREE.MathUtils.lerp(1.8, 0.6, t);
    }
  });

  return (
    <>
      <hemisphereLight ref={hemi} />
      <directionalLight ref={sun} />
    </>
  );
}

// ---------- public component ----------

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function MountainScene({ flags = 5 }: { flags?: number }) {
  const [ok, setOk] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setOk(hasWebGL());
    setMobile(window.matchMedia('(max-width: 768px), (pointer: coarse)').matches);
    readScroll();
    progress.current = progress.target;
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll);
    return () => {
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
    };
  }, []);

  if (!ok) return null;

  return (
    <Canvas
      className="!fixed inset-0 -z-10"
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !mobile, powerPreference: 'high-performance' }}
      camera={{ fov: mobile ? 70 : 55, near: 0.5, far: 3000 }}
      aria-hidden="true"
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        document.documentElement.classList.add('has-3d');
      }}
    >
      <fog attach="fog" args={['#e9a27a', 120, 820]} />
      <Sky />
      <Stars count={mobile ? 600 : 1500} />
      <Rig />
      <Terrain detail={mobile ? 150 : 260} />
      <Clouds />
      <Flags count={flags} />
    </Canvas>
  );
}
