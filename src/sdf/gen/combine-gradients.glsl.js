// Generated from src/sdf/gradients/combine.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opUnionWeights: { code: "vec2 opUnionWeights(float d1, float d2, float k) {\n  float s = ((d1 < d2) ? 1.0 : 0.0);\n  return vec2(s, (1.0 - s));\n}", uses: [] },
  opIntersectWeights: { code: "vec2 opIntersectWeights(float d1, float d2, float k) {\n  float s = ((d1 > d2) ? 1.0 : 0.0);\n  return vec2(s, (1.0 - s));\n}", uses: [] },
  opSubtractWeights: { code: "vec2 opSubtractWeights(float d1, float d2, float k) {\n  return ((d1 > -d2) ? vec2(1.0, 0.0) : vec2(0.0, -1.0));\n}", uses: [] },
  opSmoothUnionWeights: { code: "vec2 opSmoothUnionWeights(float d1, float d2, float k) {\n  float s = clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return vec2(s, (1.0 - s));\n}", uses: [] },
  opSmoothIntersectWeights: { code: "vec2 opSmoothIntersectWeights(float d1, float d2, float k) {\n  float s = clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return vec2(s, (1.0 - s));\n}", uses: [] },
  opSmoothSubtractWeights: { code: "vec2 opSmoothSubtractWeights(float d1, float d2, float k) {\n  float u = (d1 + d2);\n  float b = ((max((k - abs(u)), 0.0) * 0.5) / max(k, 1.0e-30));\n  return ((u > 0.0) ? vec2((1.0 - b), -b) : vec2(b, (b - 1.0)));\n}", uses: [] },
}
