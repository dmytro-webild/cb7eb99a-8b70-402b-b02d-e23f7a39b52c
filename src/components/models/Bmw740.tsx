import * as THREE from "three";
import { arch, extrudeProfile, finishes, useParts } from "@/components/kit/codeModel";
import Wheels from "@/components/models/Wheels";

type Bmw740Props = {
  color?: string;
};

const LENGTH = 5.2;
const WIDTH = 1.95;
const WHEEL_R = 0.36;
const WHEEL_X = 1.6;
const ARCH = WHEEL_R + 0.08;
const TRACK = WIDTH - 0.22;

const bodyShape = () => {
  const s = new THREE.Shape();
  // Rear bumper lower
  s.moveTo(-2.55, 0.28);
  // Rear wheel arch
  s.lineTo(-WHEEL_X - ARCH, 0.24);
  arch(s, -WHEEL_X, WHEEL_R, ARCH);
  // Underbody sill
  s.lineTo(WHEEL_X - ARCH, 0.22);
  // Front wheel arch
  arch(s, WHEEL_X, WHEEL_R, ARCH);
  // Front apron lower
  s.lineTo(2.55, 0.24);
  // BMW Upright Front Kidney Grille Face
  s.lineTo(2.59, 0.45);
  s.lineTo(2.57, 0.76);
  // Hood curve up to windshield base
  s.quadraticCurveTo(2.45, 0.90, 1.85, 0.96);
  s.lineTo(0.9, 1.0);
  // Windshield, Roof line and C-pillar
  s.lineTo(0.3, 1.48);
  s.lineTo(-0.8, 1.48);
  s.lineTo(-1.8, 1.06);
  // Trunk lid & Lip
  s.quadraticCurveTo(-2.15, 1.04, -2.52, 1.0);
  // Rear bumper drop
  s.lineTo(-2.58, 0.72);
  s.lineTo(-2.55, 0.28);
  return s;
};

const canopyShape = () => {
  const s = new THREE.Shape();
  s.moveTo(0.85, 0.98);
  s.lineTo(0.28, 1.45);
  s.lineTo(-0.78, 1.45);
  s.lineTo(-1.75, 1.04);
  s.lineTo(0.85, 0.98);
  return s;
};

const kidneyShape = () => {
  const s = new THREE.Shape();
  const w = 0.34;
  const h = 0.44;
  const r = 0.08;
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
};

export default function Bmw740({ color = "rgb(32, 40, 52)" }: Bmw740Props) {
  const f = useParts(() => finishes(color), [color]);
  const g = useParts(
    () => ({
      body: extrudeProfile(bodyShape(), WIDTH - 0.1, 0.04),
      canopy: extrudeProfile(canopyShape(), WIDTH - 0.48, 0.08),
      kidneyFrame: extrudeProfile(kidneyShape(), 0.08, 0.02),
      box: new THREE.BoxGeometry(1, 1, 1),
      cylinder: new THREE.CylinderGeometry(1, 1, 1, 32),
    }),
    [],
  );

  return (
    <group name="bmw-740">
      <group name="part-body">
        {/* Main Body Shell & Glass Canopy */}
        <mesh name="body" geometry={g.body} material={f.paint} />
        <mesh name="canopy" geometry={g.canopy} material={f.glass} />
        <mesh name="underbody" geometry={g.box} material={f.trim} position={[0, 0.22, 0]} scale={[LENGTH - 0.4, 0.08, WIDTH - 0.2]} />

        {/* BMW Iconic Upright Double Kidney Grille */}
        {[0.22, -0.22].map((zOffset, idx) => (
          <group key={idx} position={[2.56, 0.62, zOffset]} rotation-y={Math.PI / 2}>
            {/* Outer Chrome Frame */}
            <mesh name="kidney-frame" geometry={g.kidneyFrame} material={f.chrome} scale={[0.9, 0.9, 1]} />
            {/* Dark Backing Plate */}
            <mesh name="kidney-back" geometry={g.box} material={f.trim} position={[0, 0, -0.02]} scale={[0.3, 0.4, 0.02]} />
            {/* Vertical Chrome Slats */}
            {[-0.08, -0.03, 0.03, 0.08].map((xSlat, i) => (
              <mesh key={i} geometry={g.box} material={f.chrome} position={[xSlat, 0, 0.02]} scale={[0.012, 0.36, 0.02]} />
            ))}
          </group>
        ))}

        {/* Round BMW Hood Badge */}
        <mesh name="bmw-badge" geometry={g.cylinder} material={f.chrome} position={[2.46, 0.91, 0]} rotation-z={-0.3} scale={[0.045, 0.008, 0.045]} />

        {/* 2025 BMW Split Headlight Design */}
        {[1, -1].map((side) => (
          <group key={side}>
            {/* Upper Crystal DRL Light Strip */}
            <mesh name="drl-light" geometry={g.box} material={f.light} position={[2.54, 0.81, side * 0.72]} rotation-y={side * 0.1} scale={[0.12, 0.028, 0.34]} />

            {/* Lower Main Headlight Unit */}
            <mesh name="main-headlight-housing" geometry={g.box} material={f.trim} position={[2.52, 0.62, side * 0.74]} rotation-y={side * 0.08} scale={[0.16, 0.12, 0.30]} />
            <mesh name="main-headlight-lens" geometry={g.box} material={f.light} position={[2.55, 0.62, side * 0.74]} rotation-y={side * 0.08} scale={[0.04, 0.08, 0.24]} />

            {/* Side Mirrors with Chrome Accent */}
            <group position={[0.45, 1.02, side * 0.98]}>
              <mesh name="mirror-housing" geometry={g.box} material={f.paint} scale={[0.18, 0.10, 0.22]} />
              <mesh name="mirror-glass" geometry={g.box} material={f.chrome} position={[-0.02, 0, -side * 0.01]} scale={[0.14, 0.08, 0.02]} />
            </group>

            {/* Inset Flush Door Handles */}
            <mesh name="door-handle-front" geometry={g.box} material={f.chrome} position={[0.35, 0.88, side * (WIDTH / 2 - 0.02)]} scale={[0.14, 0.03, 0.02]} />
            <mesh name="door-handle-rear" geometry={g.box} material={f.chrome} position={[-0.65, 0.88, side * (WIDTH / 2 - 0.02)]} scale={[0.14, 0.03, 0.02]} />

            {/* Side Window Chrome Surround Accent */}
            <mesh name="window-chrome-trim" geometry={g.box} material={f.chrome} position={[-0.2, 1.05, side * (WIDTH / 2 - 0.22)]} scale={[2.0, 0.018, 0.018]} />

            {/* Front Bumper Side Air Curtain Intakes */}
            <mesh name="air-curtain" geometry={g.box} material={f.trim} position={[2.53, 0.50, side * 0.84]} rotation-y={side * 0.12} scale={[0.08, 0.24, 0.12]} />

            {/* Dual Rear Chrome Exhaust Outlets */}
            <mesh name="exhaust-tip" geometry={g.box} material={f.chrome} position={[-2.56, 0.38, side * 0.62]} scale={[0.08, 0.06, 0.16]} />
          </group>
        ))}

        {/* Rear Slim 3D LED Taillights */}
        <mesh name="taillight-bar" geometry={g.box} material={f.signal} position={[-2.56, 0.85, 0]} scale={[0.04, 0.06, WIDTH - 0.3]} />

        {/* Front & Rear Bumper Trim */}
        <mesh name="front-splitter" geometry={g.box} material={f.trim} position={[2.54, 0.24, 0]} scale={[0.12, 0.04, WIDTH - 0.3]} />
        <mesh name="rear-diffuser" geometry={g.box} material={f.trim} position={[-2.54, 0.32, 0]} scale={[0.12, 0.10, WIDTH - 0.4]} />
      </group>

      {/* 2025 Luxury Multi-Spoke Alloy Wheels (10 Spokes) */}
      <Wheels wheelbase={WHEEL_X * 2} track={TRACK} radius={WHEEL_R} spokes={10} finishes={f} />
    </group>
  );
}
