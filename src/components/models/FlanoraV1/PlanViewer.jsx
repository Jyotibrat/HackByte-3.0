import { useEffect, useRef, useState } from "react";
import { Box, RotateCcw, RotateCw, Scan } from "lucide-react";
import { Canvas, useThree } from "@react-three/fiber";
import gsap from "gsap";
import pieces from "./plan";

const finishes = {
  base: "#574f46", floor: "#c8bdac", glass: "#bfc3bd", wall: "#f8f7f5",
  trim: "#e1dcd2", wood: "#857562", linen: "#d9d3cb", accent: "#9a8267", rug: "#a39e94",
};

function CameraRig({ angle, overhead, active, sliding }) {
  const { camera, size, invalidate } = useThree();
  // A demand-rendered canvas needs a fresh frame after visibility and transform changes.
  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(frame);
  }, [active, sliding, invalidate]);

  const pose = useRef({ angle, tilt: 0.74 });
  useEffect(() => {
    const current = pose.current;
    const draw = () => {
      const radius = 25 * Math.cos(current.tilt);
      camera.position.set(radius * Math.sin(current.angle), 25 * Math.sin(current.tilt), radius * Math.cos(current.angle));
      camera.lookAt(0, 0.25, 0);
      camera.zoom = Math.min(size.width / 16.5, size.height / 14);
      camera.updateProjectionMatrix();
      invalidate();
    };
    draw();
    const tilt = overhead ? Math.PI / 2 - 0.001 : 0.74;
    if (current.angle === angle && current.tilt === tilt) return;
    const tween = gsap.to(current, {
      angle, tilt,
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.85,
      ease: "power3.inOut", onUpdate: draw,
    });
    return () => tween.kill();
  }, [camera, angle, overhead, size, invalidate]);
  return null;
}

function PlanDrawing() {
  return (
    <svg viewBox="-1 -1 14 11" aria-label="Illustrative two-bedroom apartment plan" role="img">
      {pieces.map(([x, z, w, d, , finish], i) => (
        <rect key={i} x={x} y={z} width={w} height={d} fill={finishes[finish]} stroke="#1a1a1a" strokeWidth=".02" />
      ))}
    </svg>
  );
}

export default function PlanViewer({ onReady, active, sliding }) {
  const [turns, setTurns] = useState(0);
  const [overhead, setOverhead] = useState(false);
  const [supported] = useState(() => Boolean(document.createElement("canvas").getContext("webgl2")));
  const rendered = useRef(false);
  useEffect(() => {
    if (!supported) onReady(true);
  }, [supported, onReady]);

  function firstFrame() {
    if (rendered.current) return;
    rendered.current = true;
    onReady(true);
  }
  return (
    <figure className="v1-viewer">
      <div className="v1-scene" role="img" aria-label="Illustrative two-bedroom apartment with a central kitchen and a separate study">
        {supported ? (
          <Canvas orthographic frameloop="demand" shadows dpr={[1, 2]} camera={{ position: [12, 16, 16], near: 0.1, far: 80 }}>
            <CameraRig active={active} sliding={sliding} angle={overhead ? 0 : 0.63 + turns * Math.PI / 2} overhead={overhead} />
            <hemisphereLight intensity={1.65} color="#ffffff" groundColor="#766d62" />
            <directionalLight position={[-7, 12, 5]} intensity={2.3} castShadow shadow-mapSize={[2048, 2048]}
              shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0003} />
            <directionalLight position={[4, 3, -6]} color="#bfc3bd" intensity={1.5} />
            <gridHelper args={[32, 32, "#dedad2", "#dedad2"]} position={[0, -0.42, 0]} onAfterRender={firstFrame} />
            {pieces.map(([x, z, w, d, h, finish, y = 0], i) => (
              <mesh key={i} position={[x + w / 2 - 6, y + h / 2, z + d / 2 - 4.5]} castShadow receiveShadow>
                <boxGeometry args={[w, h, d]} />
                <meshStandardMaterial color={finishes[finish]} transparent={finish === "glass"} opacity={finish === "glass" ? 0.43 : 1} />
              </mesh>
            ))}
          </Canvas>
        ) : <PlanDrawing />}
      </div>
      <figcaption>
        <span>Fig. 01 / Illustrative layout</span>
        {supported && <div className="v1-tools">
          <button aria-label="Rotate left" onClick={() => { setOverhead(false); setTurns(turns - 1); }}><RotateCcw /></button>
          <button aria-label={overhead ? "Show 3D view" : "Show floor plan"} onClick={() => setOverhead(!overhead)}>{overhead ? <Box /> : <Scan />}</button>
          <button aria-label="Rotate right" onClick={() => { setOverhead(false); setTurns(turns + 1); }}><RotateCw /></button>
        </div>}
      </figcaption>
    </figure>
  );
}
