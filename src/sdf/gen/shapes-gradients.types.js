// Generated from src/sdf/gradients/shapes.js by scripts/build-sdf.mjs: do not edit.
export const TYPES = {
  sdSphereGradient: { params: [{"name":"p","type":"vec3"},{"name":"r","type":"f32"}], returns: 'vec4' },
  sdBoxGradient: { params: [{"name":"p","type":"vec3"},{"name":"b","type":"vec3"}], returns: 'vec4' },
  sdRoundBoxGradient: { params: [{"name":"p","type":"vec3"},{"name":"b","type":"vec3"},{"name":"r","type":"f32"}], returns: 'vec4' },
  sdCapsuleGradient: { params: [{"name":"p","type":"vec3"},{"name":"a","type":"vec3"},{"name":"b","type":"vec3"},{"name":"r","type":"f32"}], returns: 'vec4' },
  sdVerticalCapsuleGradient: { params: [{"name":"p","type":"vec3"},{"name":"h","type":"f32"},{"name":"r","type":"f32"}], returns: 'vec4' },
  sdRoundConeGradient: { params: [{"name":"p","type":"vec3"},{"name":"a","type":"vec3"},{"name":"b","type":"vec3"},{"name":"r1","type":"f32"},{"name":"r2","type":"f32"}], returns: 'vec4' },
  sdPlaneGradient: { params: [{"name":"p","type":"vec3"},{"name":"n","type":"vec3"},{"name":"h","type":"f32"}], returns: 'vec4' },
  sdTaperedBoxGradient: { params: [{"name":"p","type":"vec3"},{"name":"b1","type":"vec2"},{"name":"b2","type":"vec2"},{"name":"o","type":"vec2"},{"name":"h","type":"f32"},{"name":"r","type":"f32"}], returns: 'vec4' },
}
