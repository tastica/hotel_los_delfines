/** Shaders for the rooftop pool: cover-fit photo, water-only refraction + caustics + pointer ripples. */
export const waterVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const waterFragment = /* glsl */ `
precision highp float;
uniform sampler2D uMap;
uniform float uTime;
uniform float uImgAspect;
uniform float uViewAspect;
uniform float uZoom;
uniform float uDrift;
uniform vec3 uRipples[4]; // xy = screen uv, z = start time
varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 uv = vUv;

  // Scroll zoom/drift, then "cover" fit so the photo is never stretched.
  vec2 st = (uv - 0.5) / uZoom + 0.5 + vec2(0.0, uDrift);
  vec2 sc = uViewAspect > uImgAspect
    ? vec2(1.0, uImgAspect / uViewAspect)
    : vec2(uViewAspect / uImgAspect, 1.0);
  vec2 iuv = (st - 0.5) * sc + 0.5;

  // Water mask in image space (v = 0 at the bottom): sky, skyline and pool edge stay still.
  float mask = 1.0 - smoothstep(0.25, 0.345, iuv.y);

  // Layered sine refraction (tiny amplitude).
  vec2 p = iuv * vec2(uImgAspect, 1.0) * vec2(26.0, 40.0);
  float w1 = sin(p.x * 0.9 + uTime * 0.8 + sin(p.y * 0.7 + uTime * 0.5) * 1.6);
  float w2 = sin(p.y * 1.1 - uTime * 0.6 + sin(p.x * 0.8 - uTime * 0.4) * 1.3);
  vec2 disp = vec2(w1, w2) * 0.0035;

  // Pointer ripples (damped rings).
  vec2 rip = vec2(0.0);
  float ringLight = 0.0;
  for (int i = 0; i < 4; i++) {
    vec3 r = uRipples[i];
    float age = uTime - r.z;
    if (age > 0.0 && age < 4.5) {
      vec2 d = (uv - r.xy) * vec2(uViewAspect, 1.0);
      float dist = length(d);
      float front = age * 0.26;
      float env = exp(-pow((dist - front) / 0.07, 2.0)) * exp(-age * 0.95);
      float wave = sin((dist - front) * 62.0) * env;
      rip += normalize(d + 1e-4) * wave * 0.006;
      ringLight += env * (0.5 + 0.5 * wave);
    }
  }

  vec3 col = texture2D(uMap, iuv + (disp + rip) * mask).rgb;

  // Soft drifting caustics, additive and low.
  vec2 q = iuv * vec2(uImgAspect, 1.0) * vec2(14.0, 22.0);
  float c1 = 1.0 - abs(sin(q.x + sin(q.y * 1.2 + uTime * 0.5) * 1.5 + uTime * 0.35));
  float c2 = 1.0 - abs(sin(q.y * 0.9 - uTime * 0.3 + sin(q.x * 1.1 - uTime * 0.45) * 1.4));
  float caus = pow(c1 * c2, 3.0);
  float depth = 0.55 + 0.45 * clamp(1.0 - iuv.y / 0.34, 0.0, 1.0);
  col += vec3(0.72, 0.96, 1.0) * (caus * 0.2 * depth + ringLight * 0.05) * mask;

  // Vignette + very light grain.
  float v = length((uv - 0.5) * vec2(1.0, 0.9));
  col *= 1.0 - 0.26 * smoothstep(0.45, 0.95, v);
  col += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.02;

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;
