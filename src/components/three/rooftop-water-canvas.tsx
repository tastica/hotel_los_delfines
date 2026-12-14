"use client";

import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { ShaderMaterial, SRGBColorSpace, Vector3 } from "three";
import type { MotionValue } from "motion/react";
import { waterFragment, waterVertex } from "./water-shader";

export type RippleInput = { x: number; y: number };

type Props = {
  src: string;
  imgAspect: number;
  /** Section progress 0 → 1 (drives zoom 1.08 → 1.0 and drift). */
  progress: MotionValue<number>;
  /** Queue of pointer ripples in screen uv (v = 0 at the bottom). Consumed each frame. */
  ripples: RefObject<RippleInput[]>;
  /** Only render frames while the section is in view. */
  active: boolean;
  onReady: () => void;
};

function Scene({ src, imgAspect, progress, ripples, onReady }: Omit<Props, "active">) {
  const texture = useTexture(src, (tex) => {
    tex.colorSpace = SRGBColorSpace;
  });
  const size = useThree((s) => s.size);
  const matRef = useRef<ShaderMaterial>(null);
  const clock = useRef({ t: 0, next: 0 });

  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uTime: { value: 0 },
      uImgAspect: { value: imgAspect },
      uViewAspect: { value: 1 },
      uZoom: { value: 1.08 },
      uDrift: { value: 0.012 },
      uRipples: { value: Array.from({ length: 4 }, () => new Vector3(0.5, 0.5, -100)) },
    }),
    [texture, imgAspect],
  );

  useEffect(() => {
    onReady();
  }, [onReady]);

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const c = clock.current;
    c.t += Math.min(delta, 0.05);
    const u = mat.uniforms;
    u.uTime.value = c.t;
    u.uViewAspect.value = size.width / Math.max(size.height, 1);
    const p = Math.min(Math.max(progress.get(), 0), 1);
    u.uZoom.value = 1.08 - 0.08 * p;
    u.uDrift.value = (1 - p) * 0.012;
    const queue = ripples.current;
    while (queue.length) {
      const r = queue.shift()!;
      (u.uRipples.value[c.next] as Vector3).set(r.x, r.y, c.t);
      c.next = (c.next + 1) % 4;
    }
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={waterVertex}
        fragmentShader={waterFragment}
        toneMapped={false}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function RooftopWaterCanvas({ active, ...rest }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      flat
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <Scene {...rest} />
      </Suspense>
    </Canvas>
  );
}
