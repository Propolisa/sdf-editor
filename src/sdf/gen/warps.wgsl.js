// Generated from src/sdf/ops/warps.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opTranslate: { code: "fn opTranslate(p: vec3f, t: vec3f) -> vec3f {\n  return (p - t);\n}", uses: [] },
  op90RotateX: { code: "fn op90RotateX(p: vec3f) -> vec3f {\n  return vec3f(p.x, p.z, -p.y);\n}", uses: [] },
  op90RotateY: { code: "fn op90RotateY(p: vec3f) -> vec3f {\n  return vec3f(-p.z, p.y, p.x);\n}", uses: [] },
  op90RotateZ: { code: "fn op90RotateZ(p: vec3f) -> vec3f {\n  return vec3f(p.y, -p.x, p.z);\n}", uses: [] },
  opRotateX: { code: "fn opRotateX(p: vec3f, a: f32) -> vec3f {\n  let s: f32 = sin(a);\n  let c: f32 = cos(a);\n  return vec3f(p.x, ((c * p.y) + (s * p.z)), ((-s * p.y) + (c * p.z)));\n}", uses: [] },
  opRotateY: { code: "fn opRotateY(p: vec3f, a: f32) -> vec3f {\n  let s: f32 = sin(a);\n  let c: f32 = cos(a);\n  return vec3f(((c * p.x) - (s * p.z)), p.y, ((s * p.x) + (c * p.z)));\n}", uses: [] },
  opRotateZ: { code: "fn opRotateZ(p: vec3f, a: f32) -> vec3f {\n  let s: f32 = sin(a);\n  let c: f32 = cos(a);\n  return vec3f(((c * p.x) + (s * p.y)), ((-s * p.x) + (c * p.y)), p.z);\n}", uses: [] },
  opRotateE: { code: "fn opRotateE(p: vec3f, e: vec3f, a: f32) -> vec3f {\n  let c: f32 = cos(a);\n  return (((e * (dot(e, p) * (1.0 - c))) - (cross(e, p) * sin(a))) + (p * c));\n}", uses: [] },
  opScale: { code: "fn opScale(p: vec3f, s: f32) -> vec3f {\n  return (p / s);\n}", uses: [] },
  opTransform: { code: "fn opTransform(p: vec3f, c0: vec4f, c1: vec4f, c2: vec4f, c3: vec4f) -> vec3f {\n  return ((((c0.xyz * p.x) + (c1.xyz * p.y)) + (c2.xyz * p.z)) + c3.xyz);\n}", uses: [] },
  opSymmetryX: { code: "fn opSymmetryX(p: vec3f) -> vec3f {\n  return vec3f(abs(p.x), p.y, p.z);\n}", uses: [] },
  opSymmetryY: { code: "fn opSymmetryY(p: vec3f) -> vec3f {\n  return vec3f(p.x, abs(p.y), p.z);\n}", uses: [] },
  opSymmetryZ: { code: "fn opSymmetryZ(p: vec3f) -> vec3f {\n  return vec3f(p.x, p.y, abs(p.z));\n}", uses: [] },
  opInfArray: { code: "fn opInfArray(p: vec3f, c: vec3f) -> vec3f {\n  return (p - (c * round((p / c))));\n}", uses: [] },
  opLimArray: { code: "fn opLimArray(p: vec3f, c: f32, lim: vec3f) -> vec3f {\n  return (p - (clamp(round((p / c)), -lim, lim) * c));\n}", uses: [] },
  opElongate: { code: "fn opElongate(p: vec3f, h: vec3f) -> vec3f {\n  return (p - clamp(p, -h, h));\n}", uses: [] },
  opTwist: { code: "fn opTwist(p: vec3f, k: f32) -> vec3f {\n  let s: f32 = sin((k * p.y));\n  let c: f32 = cos((k * p.y));\n  return vec3f(((c * p.x) - (s * p.z)), ((s * p.x) + (c * p.z)), p.y);\n}", uses: [] },
  opCheapBend: { code: "fn opCheapBend(p: vec3f, k: f32) -> vec3f {\n  let s: f32 = sin((k * p.x));\n  let c: f32 = cos((k * p.x));\n  return vec3f(((c * p.x) - (s * p.y)), ((s * p.x) + (c * p.y)), p.z);\n}", uses: [] },
  opRound: { code: "fn opRound(d: f32, r: f32) -> f32 {\n  return (d - r);\n}", uses: [] },
  opOnion: { code: "fn opOnion(d: f32, thickness: f32) -> f32 {\n  return (abs(d) - thickness);\n}", uses: [] },
}
