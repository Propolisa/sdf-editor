// Generated from src/sdf/gradients/warps.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opTranslateAlong: { code: "vec3 opTranslateAlong(vec3 p, vec3 v, vec3 t) {\n  return v;\n}", uses: [] },
  op90RotateXAlong: { code: "vec3 op90RotateXAlong(vec3 p, vec3 v) {\n  return vec3(v.x, v.z, -v.y);\n}", uses: [] },
  op90RotateYAlong: { code: "vec3 op90RotateYAlong(vec3 p, vec3 v) {\n  return vec3(-v.z, v.y, v.x);\n}", uses: [] },
  op90RotateZAlong: { code: "vec3 op90RotateZAlong(vec3 p, vec3 v) {\n  return vec3(v.y, -v.x, v.z);\n}", uses: [] },
  opRotateXAlong: { code: "vec3 opRotateXAlong(vec3 p, vec3 v, float a) {\n  float s = sin(a);\n  float c = cos(a);\n  return vec3(v.x, ((c * v.y) + (s * v.z)), ((-s * v.y) + (c * v.z)));\n}", uses: [] },
  opRotateYAlong: { code: "vec3 opRotateYAlong(vec3 p, vec3 v, float a) {\n  float s = sin(a);\n  float c = cos(a);\n  return vec3(((c * v.x) - (s * v.z)), v.y, ((s * v.x) + (c * v.z)));\n}", uses: [] },
  opRotateZAlong: { code: "vec3 opRotateZAlong(vec3 p, vec3 v, float a) {\n  float s = sin(a);\n  float c = cos(a);\n  return vec3(((c * v.x) + (s * v.y)), ((-s * v.x) + (c * v.y)), v.z);\n}", uses: [] },
  opRotateEAlong: { code: "vec3 opRotateEAlong(vec3 p, vec3 v, vec3 e, float a) {\n  float c = cos(a);\n  return (((e * (dot(e, v) * (1.0 - c))) - (cross(e, v) * sin(a))) + (v * c));\n}", uses: [] },
  opScaleAlong: { code: "vec3 opScaleAlong(vec3 p, vec3 v, float s) {\n  return (v / s);\n}", uses: [] },
  opTransformAlong: { code: "vec3 opTransformAlong(vec3 p, vec3 v, vec4 c0, vec4 c1, vec4 c2, vec4 c3) {\n  return (((c0.xyz * v.x) + (c1.xyz * v.y)) + (c2.xyz * v.z));\n}", uses: [] },
  opSymmetryXAlong: { code: "vec3 opSymmetryXAlong(vec3 p, vec3 v) {\n  return vec3(((p.x < 0.0) ? -v.x : v.x), v.y, v.z);\n}", uses: [] },
  opSymmetryYAlong: { code: "vec3 opSymmetryYAlong(vec3 p, vec3 v) {\n  return vec3(v.x, ((p.y < 0.0) ? -v.y : v.y), v.z);\n}", uses: [] },
  opSymmetryZAlong: { code: "vec3 opSymmetryZAlong(vec3 p, vec3 v) {\n  return vec3(v.x, v.y, ((p.z < 0.0) ? -v.z : v.z));\n}", uses: [] },
  opAffineAlong: { code: "vec3 opAffineAlong(vec3 p, vec3 v, vec4 r0, vec4 r1, vec4 r2) {\n  return vec3(dot(r0.xyz, v), dot(r1.xyz, v), dot(r2.xyz, v));\n}", uses: [] },
  opRoundWeight: { code: "float opRoundWeight(float d, float r) {\n  return 1.0;\n}", uses: [] },
}
