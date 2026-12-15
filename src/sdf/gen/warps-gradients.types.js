// Generated from src/sdf/gradients/warps.js by scripts/build-sdf.mjs: do not edit.
export const TYPES = {
  opTranslateAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"t","type":"vec3"}], returns: 'vec3' },
  op90RotateXAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"}], returns: 'vec3' },
  op90RotateYAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"}], returns: 'vec3' },
  op90RotateZAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"}], returns: 'vec3' },
  opRotateXAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"a","type":"f32"}], returns: 'vec3' },
  opRotateYAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"a","type":"f32"}], returns: 'vec3' },
  opRotateZAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"a","type":"f32"}], returns: 'vec3' },
  opRotateEAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"e","type":"vec3"},{"name":"a","type":"f32"}], returns: 'vec3' },
  opScaleAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"s","type":"f32"}], returns: 'vec3' },
  opTransformAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"c0","type":"vec4"},{"name":"c1","type":"vec4"},{"name":"c2","type":"vec4"},{"name":"c3","type":"vec4"}], returns: 'vec3' },
  opSymmetryXAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"}], returns: 'vec3' },
  opSymmetryYAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"}], returns: 'vec3' },
  opSymmetryZAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"}], returns: 'vec3' },
  opAffineAlong: { params: [{"name":"p","type":"vec3"},{"name":"v","type":"vec3"},{"name":"r0","type":"vec4"},{"name":"r1","type":"vec4"},{"name":"r2","type":"vec4"}], returns: 'vec3' },
  opRoundWeight: { params: [{"name":"d","type":"f32"},{"name":"r","type":"f32"}], returns: 'f32' },
}
