// Generated from src/sdf/ops/warps.js by scripts/build-sdf.mjs: do not edit.
export const CONSTANTS = ""
export const FUNCTIONS = {
  opTranslate: { code: "vec3 opTranslate(vec3 p, vec3 t) {\n  return (p - t);\n}", uses: [] },
  op90RotateX: { code: "vec3 op90RotateX(vec3 p) {\n  return vec3(p.x, p.z, -p.y);\n}", uses: [] },
  op90RotateY: { code: "vec3 op90RotateY(vec3 p) {\n  return vec3(-p.z, p.y, p.x);\n}", uses: [] },
  op90RotateZ: { code: "vec3 op90RotateZ(vec3 p) {\n  return vec3(p.y, -p.x, p.z);\n}", uses: [] },
  opRotateX: { code: "vec3 opRotateX(vec3 p, float a) {\n  float s = sin(a);\n  float c = cos(a);\n  return vec3(p.x, ((c * p.y) + (s * p.z)), ((-s * p.y) + (c * p.z)));\n}", uses: [] },
  opRotateY: { code: "vec3 opRotateY(vec3 p, float a) {\n  float s = sin(a);\n  float c = cos(a);\n  return vec3(((c * p.x) - (s * p.z)), p.y, ((s * p.x) + (c * p.z)));\n}", uses: [] },
  opRotateZ: { code: "vec3 opRotateZ(vec3 p, float a) {\n  float s = sin(a);\n  float c = cos(a);\n  return vec3(((c * p.x) + (s * p.y)), ((-s * p.x) + (c * p.y)), p.z);\n}", uses: [] },
  opRotateE: { code: "vec3 opRotateE(vec3 p, vec3 e, float a) {\n  float c = cos(a);\n  return (((e * (dot(e, p) * (1.0 - c))) - (cross(e, p) * sin(a))) + (p * c));\n}", uses: [] },
  opScale: { code: "vec3 opScale(vec3 p, float s) {\n  return (p / s);\n}", uses: [] },
  opTransform: { code: "vec3 opTransform(vec3 p, vec4 c0, vec4 c1, vec4 c2, vec4 c3) {\n  return ((((c0.xyz * p.x) + (c1.xyz * p.y)) + (c2.xyz * p.z)) + c3.xyz);\n}", uses: [] },
  opSymmetryX: { code: "vec3 opSymmetryX(vec3 p) {\n  return vec3(abs(p.x), p.y, p.z);\n}", uses: [] },
  opSymmetryY: { code: "vec3 opSymmetryY(vec3 p) {\n  return vec3(p.x, abs(p.y), p.z);\n}", uses: [] },
  opSymmetryZ: { code: "vec3 opSymmetryZ(vec3 p) {\n  return vec3(p.x, p.y, abs(p.z));\n}", uses: [] },
  opInfArray: { code: "vec3 opInfArray(vec3 p, vec3 c) {\n  return (p - (c * round((p / c))));\n}", uses: [] },
  opLimArray: { code: "vec3 opLimArray(vec3 p, float c, vec3 lim) {\n  return (p - (clamp(round((p / c)), -lim, lim) * c));\n}", uses: [] },
  opElongate: { code: "vec3 opElongate(vec3 p, vec3 h) {\n  return (p - clamp(p, -h, h));\n}", uses: [] },
  opTwist: { code: "vec3 opTwist(vec3 p, float k) {\n  float s = sin((k * p.y));\n  float c = cos((k * p.y));\n  return vec3(((c * p.x) - (s * p.z)), ((s * p.x) + (c * p.z)), p.y);\n}", uses: [] },
  opCheapBend: { code: "vec3 opCheapBend(vec3 p, float k) {\n  float s = sin((k * p.x));\n  float c = cos((k * p.x));\n  return vec3(((c * p.x) - (s * p.y)), ((s * p.x) + (c * p.y)), p.z);\n}", uses: [] },
  opRound: { code: "float opRound(float d, float r) {\n  return (d - r);\n}", uses: [] },
  opOnion: { code: "float opOnion(float d, float thickness) {\n  return (abs(d) - thickness);\n}", uses: [] },
}
