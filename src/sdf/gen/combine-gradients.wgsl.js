// Generated from src/sdf/gradients/combine.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opUnionWeights: { code: "fn opUnionWeights(d1: f32, d2: f32, k: f32) -> vec2f {\n  let s: f32 = select(0.0, 1.0, (d1 < d2));\n  return vec2f(s, (1.0 - s));\n}", uses: [] },
  opIntersectWeights: { code: "fn opIntersectWeights(d1: f32, d2: f32, k: f32) -> vec2f {\n  let s: f32 = select(0.0, 1.0, (d1 > d2));\n  return vec2f(s, (1.0 - s));\n}", uses: [] },
  opSubtractWeights: { code: "fn opSubtractWeights(d1: f32, d2: f32, k: f32) -> vec2f {\n  return select(vec2f(0.0, -1.0), vec2f(1.0, 0.0), (d1 > -d2));\n}", uses: [] },
  opSmoothUnionWeights: { code: "fn opSmoothUnionWeights(d1: f32, d2: f32, k: f32) -> vec2f {\n  let s: f32 = clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return vec2f(s, (1.0 - s));\n}", uses: [] },
  opSmoothIntersectWeights: { code: "fn opSmoothIntersectWeights(d1: f32, d2: f32, k: f32) -> vec2f {\n  let s: f32 = clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return vec2f(s, (1.0 - s));\n}", uses: [] },
  opSmoothSubtractWeights: { code: "fn opSmoothSubtractWeights(d1: f32, d2: f32, k: f32) -> vec2f {\n  let u: f32 = (d1 + d2);\n  let b: f32 = ((max((k - abs(u)), 0.0) * 0.5) / max(k, 1.0e-30));\n  return select(vec2f(b, (b - 1.0)), vec2f((1.0 - b), -b), (u > 0.0));\n}", uses: [] },
}
