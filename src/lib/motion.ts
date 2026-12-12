/** Motion tokens (design doc §7). Restrained ease-out, no bounce. */
export const ease = {
  expo: [0.16, 1, 0.3, 1] as const,
  quart: [0.25, 1, 0.5, 1] as const,
};
export const duration = {
  text: 0.7, // 500–800ms
  image: 1.1, // 700–1200ms
  section: 0.8, // 600–1000ms
  button: 0.2, // 150–250ms
};
export const gsapEase = {
  expo: "expo.out",
  quart: "quart.out",
};
