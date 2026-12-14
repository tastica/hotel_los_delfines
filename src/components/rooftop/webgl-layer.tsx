"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useState, type ReactNode, type RefObject } from "react";
import type { MotionValue } from "motion/react";
import type { RippleInput } from "@/components/three/rooftop-water-canvas";

const RooftopWaterCanvas = dynamic(() => import("@/components/three/rooftop-water-canvas"), {
  ssr: false,
});

/** If WebGL throws at runtime, silently fall back to the static photo underneath. */
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Props = {
  src: string;
  imgAspect: number;
  progress: MotionValue<number>;
  ripples: RefObject<RippleInput[]>;
  active: boolean;
};

/** Canvas wrapper that fades in over the static image once the texture is ready. */
export function WebglLayer(props: Props) {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 transition-opacity duration-[1200ms] ease-out"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <Boundary>
        <RooftopWaterCanvas {...props} onReady={onReady} />
      </Boundary>
    </div>
  );
}

/** Feature test: WebGL2 or WebGL context available. */
export function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
