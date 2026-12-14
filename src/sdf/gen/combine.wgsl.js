// Generated from src/sdf/ops/combine.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opUnion: { code: "fn opUnion(d1: f32, d2: f32) -> f32 {\n  return min(d1, d2);\n}", uses: [] },
  opSubtract: { code: "fn opSubtract(d1: f32, d2: f32) -> f32 {\n  return max(d1, -d2);\n}", uses: [] },
  opIntersect: { code: "fn opIntersect(d1: f32, d2: f32) -> f32 {\n  return max(d1, d2);\n}", uses: [] },
  opChamferUnion: { code: "fn opChamferUnion(d1: f32, d2: f32, r: f32) -> f32 {\n  return min(min(d1, d2), (((d1 - r) + d2) * 0.5));\n}", uses: [] },
  opChamferSubtract: { code: "fn opChamferSubtract(d1: f32, d2: f32, r: f32) -> f32 {\n  return max(max(d1, -d2), (((d1 + r) - d2) * 0.5));\n}", uses: [] },
  opChamferIntersect: { code: "fn opChamferIntersect(d1: f32, d2: f32, r: f32) -> f32 {\n  return max(max(d1, d2), (((d1 + r) + d2) * 0.5));\n}", uses: [] },
  opSmoothUnion: { code: "fn opSmoothUnion(d1: f32, d2: f32, k: f32) -> f32 {\n  let h: f32 = clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return (mix(d2, d1, h) - ((k * h) * (1.0 - h)));\n}", uses: [] },
  opSmoothSubtract: { code: "fn opSmoothSubtract(d1: f32, d2: f32, k: f32) -> f32 {\n  let h: f32 = clamp((0.5 - ((0.5 * (d1 + d2)) / k)), 0.0, 1.0);\n  return (mix(d1, -d2, h) + ((k * h) * (1.0 - h)));\n}", uses: [] },
  opSmoothIntersect: { code: "fn opSmoothIntersect(d1: f32, d2: f32, k: f32) -> f32 {\n  let h: f32 = clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return (mix(d2, d1, h) + ((k * h) * (1.0 - h)));\n}", uses: [] },
  opDisplace: { code: "fn opDisplace(d1: f32, d2: f32) -> f32 {\n  return (d1 + d2);\n}", uses: [] },
  opUnionShare: { code: "fn opUnionShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return select(0.0, 1.0, (d1 < d2));\n}", uses: [] },
  opSubtractShare: { code: "fn opSubtractShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return 1.0;\n}", uses: [] },
  opIntersectShare: { code: "fn opIntersectShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return select(0.0, 1.0, (d1 > d2));\n}", uses: [] },
  opSmoothUnionShare: { code: "fn opSmoothUnionShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n}", uses: [] },
  opSmoothSubtractShare: { code: "fn opSmoothSubtractShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return 1.0;\n}", uses: [] },
  opSmoothIntersectShare: { code: "fn opSmoothIntersectShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n}", uses: [] },
  opChamferUnionShare: { code: "fn opChamferUnionShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return select(0.0, 1.0, (d1 < d2));\n}", uses: [] },
  opChamferSubtractShare: { code: "fn opChamferSubtractShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return 1.0;\n}", uses: [] },
  opChamferIntersectShare: { code: "fn opChamferIntersectShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return select(0.0, 1.0, (d1 > d2));\n}", uses: [] },
  opDisplaceShare: { code: "fn opDisplaceShare(d1: f32, d2: f32, k: f32) -> f32 {\n  return 1.0;\n}", uses: [] },
}
