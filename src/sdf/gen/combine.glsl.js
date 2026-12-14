// Generated from src/sdf/ops/combine.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opUnion: { code: "float opUnion(float d1, float d2) {\n  return min(d1, d2);\n}", uses: [] },
  opSubtract: { code: "float opSubtract(float d1, float d2) {\n  return max(d1, -d2);\n}", uses: [] },
  opIntersect: { code: "float opIntersect(float d1, float d2) {\n  return max(d1, d2);\n}", uses: [] },
  opChamferUnion: { code: "float opChamferUnion(float d1, float d2, float r) {\n  return min(min(d1, d2), (((d1 - r) + d2) * 0.5));\n}", uses: [] },
  opChamferSubtract: { code: "float opChamferSubtract(float d1, float d2, float r) {\n  return max(max(d1, -d2), (((d1 + r) - d2) * 0.5));\n}", uses: [] },
  opChamferIntersect: { code: "float opChamferIntersect(float d1, float d2, float r) {\n  return max(max(d1, d2), (((d1 + r) + d2) * 0.5));\n}", uses: [] },
  opSmoothUnion: { code: "float opSmoothUnion(float d1, float d2, float k) {\n  float h = clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return (mix(d2, d1, h) - ((k * h) * (1.0 - h)));\n}", uses: [] },
  opSmoothSubtract: { code: "float opSmoothSubtract(float d1, float d2, float k) {\n  float h = clamp((0.5 - ((0.5 * (d1 + d2)) / k)), 0.0, 1.0);\n  return (mix(d1, -d2, h) + ((k * h) * (1.0 - h)));\n}", uses: [] },
  opSmoothIntersect: { code: "float opSmoothIntersect(float d1, float d2, float k) {\n  float h = clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n  return (mix(d2, d1, h) + ((k * h) * (1.0 - h)));\n}", uses: [] },
  opDisplace: { code: "float opDisplace(float d1, float d2) {\n  return (d1 + d2);\n}", uses: [] },
  opUnionShare: { code: "float opUnionShare(float d1, float d2, float k) {\n  return ((d1 < d2) ? 1.0 : 0.0);\n}", uses: [] },
  opSubtractShare: { code: "float opSubtractShare(float d1, float d2, float k) {\n  return 1.0;\n}", uses: [] },
  opIntersectShare: { code: "float opIntersectShare(float d1, float d2, float k) {\n  return ((d1 > d2) ? 1.0 : 0.0);\n}", uses: [] },
  opSmoothUnionShare: { code: "float opSmoothUnionShare(float d1, float d2, float k) {\n  return clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n}", uses: [] },
  opSmoothSubtractShare: { code: "float opSmoothSubtractShare(float d1, float d2, float k) {\n  return 1.0;\n}", uses: [] },
  opSmoothIntersectShare: { code: "float opSmoothIntersectShare(float d1, float d2, float k) {\n  return clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0.0, 1.0);\n}", uses: [] },
  opChamferUnionShare: { code: "float opChamferUnionShare(float d1, float d2, float k) {\n  return ((d1 < d2) ? 1.0 : 0.0);\n}", uses: [] },
  opChamferSubtractShare: { code: "float opChamferSubtractShare(float d1, float d2, float k) {\n  return 1.0;\n}", uses: [] },
  opChamferIntersectShare: { code: "float opChamferIntersectShare(float d1, float d2, float k) {\n  return ((d1 > d2) ? 1.0 : 0.0);\n}", uses: [] },
  opDisplaceShare: { code: "float opDisplaceShare(float d1, float d2, float k) {\n  return 1.0;\n}", uses: [] },
}
