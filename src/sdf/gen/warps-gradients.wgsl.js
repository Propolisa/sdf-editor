// Generated from src/sdf/gradients/warps.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opTranslateAlong: { code: "fn opTranslateAlong(p: vec3f, v: vec3f, t: vec3f) -> vec3f {\n  return v;\n}", uses: [] },
  op90RotateXAlong: { code: "fn op90RotateXAlong(p: vec3f, v: vec3f) -> vec3f {\n  return vec3f(v.x, v.z, -v.y);\n}", uses: [] },
  op90RotateYAlong: { code: "fn op90RotateYAlong(p: vec3f, v: vec3f) -> vec3f {\n  return vec3f(-v.z, v.y, v.x);\n}", uses: [] },
  op90RotateZAlong: { code: "fn op90RotateZAlong(p: vec3f, v: vec3f) -> vec3f {\n  return vec3f(v.y, -v.x, v.z);\n}", uses: [] },
  opRotateXAlong: { code: "fn opRotateXAlong(p: vec3f, v: vec3f, a: f32) -> vec3f {\n  let s: f32 = sin(a);\n  let c: f32 = cos(a);\n  return vec3f(v.x, ((c * v.y) + (s * v.z)), ((-s * v.y) + (c * v.z)));\n}", uses: [] },
  opRotateYAlong: { code: "fn opRotateYAlong(p: vec3f, v: vec3f, a: f32) -> vec3f {\n  let s: f32 = sin(a);\n  let c: f32 = cos(a);\n  return vec3f(((c * v.x) - (s * v.z)), v.y, ((s * v.x) + (c * v.z)));\n}", uses: [] },
  opRotateZAlong: { code: "fn opRotateZAlong(p: vec3f, v: vec3f, a: f32) -> vec3f {\n  let s: f32 = sin(a);\n  let c: f32 = cos(a);\n  return vec3f(((c * v.x) + (s * v.y)), ((-s * v.x) + (c * v.y)), v.z);\n}", uses: [] },
  opRotateEAlong: { code: "fn opRotateEAlong(p: vec3f, v: vec3f, e: vec3f, a: f32) -> vec3f {\n  let c: f32 = cos(a);\n  return (((e * (dot(e, v) * (1.0 - c))) - (cross(e, v) * sin(a))) + (v * c));\n}", uses: [] },
  opScaleAlong: { code: "fn opScaleAlong(p: vec3f, v: vec3f, s: f32) -> vec3f {\n  return (v / s);\n}", uses: [] },
  opTransformAlong: { code: "fn opTransformAlong(p: vec3f, v: vec3f, c0: vec4f, c1: vec4f, c2: vec4f, c3: vec4f) -> vec3f {\n  return (((c0.xyz * v.x) + (c1.xyz * v.y)) + (c2.xyz * v.z));\n}", uses: [] },
  opSymmetryXAlong: { code: "fn opSymmetryXAlong(p: vec3f, v: vec3f) -> vec3f {\n  return vec3f(select(v.x, -v.x, (p.x < 0.0)), v.y, v.z);\n}", uses: [] },
  opSymmetryYAlong: { code: "fn opSymmetryYAlong(p: vec3f, v: vec3f) -> vec3f {\n  return vec3f(v.x, select(v.y, -v.y, (p.y < 0.0)), v.z);\n}", uses: [] },
  opSymmetryZAlong: { code: "fn opSymmetryZAlong(p: vec3f, v: vec3f) -> vec3f {\n  return vec3f(v.x, v.y, select(v.z, -v.z, (p.z < 0.0)));\n}", uses: [] },
  opAffineAlong: { code: "fn opAffineAlong(p: vec3f, v: vec3f, r0: vec4f, r1: vec4f, r2: vec4f) -> vec3f {\n  return vec3f(dot(r0.xyz, v), dot(r1.xyz, v), dot(r2.xyz, v));\n}", uses: [] },
  opRoundWeight: { code: "fn opRoundWeight(d: f32, r: f32) -> f32 {\n  return 1.0;\n}", uses: [] },
}
