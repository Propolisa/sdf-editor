// Generated from src/sdf/ops/imported.js by scripts/build-sdf.mjs: do not edit.
export const TYPES = {
  sdLpBox: { params: [{"name":"p","type":"vec3"},{"name":"b","type":"vec3"},{"name":"r","type":"vec4"},{"name":"e","type":"vec2"}], returns: 'f32' },
  sdLpCone: { params: [{"name":"p","type":"vec3"},{"name":"r","type":"f32"},{"name":"h","type":"f32"}], returns: 'f32' },
  opScSmoothUnion: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opScSmoothIntersect: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opScSmoothSubtract: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opScSmoothUnionShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opScSmoothIntersectShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opScSmoothSubtractShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opScPolarFold: { params: [{"name":"p","type":"vec3"}], returns: 'vec3' },
  opScWaveZ: { params: [{"name":"p","type":"vec3"},{"name":"o","type":"f32"},{"name":"f","type":"f32"},{"name":"a","type":"f32"}], returns: 'vec3' },
  sdScWave: { params: [{"name":"p","type":"vec3"},{"name":"r","type":"f32"},{"name":"a","type":"f32"},{"name":"f","type":"f32"},{"name":"ph","type":"f32"}], returns: 'f32' },
  sdScWaveShell: { params: [{"name":"p","type":"vec3"},{"name":"r","type":"f32"},{"name":"a","type":"f32"},{"name":"f","type":"f32"},{"name":"ph","type":"f32"},{"name":"t","type":"f32"}], returns: 'f32' },
  sdScCylinders: { params: [{"name":"p","type":"vec3"},{"name":"a","type":"vec3"},{"name":"axis","type":"vec3"},{"name":"l","type":"f32"},{"name":"ri","type":"f32"},{"name":"re","type":"f32"},{"name":"e","type":"f32"}], returns: 'f32' },
  sdScTubular: { params: [{"name":"p","type":"vec3"},{"name":"a","type":"vec3"},{"name":"axis","type":"vec3"},{"name":"mr","type":"f32"},{"name":"ht","type":"f32"},{"name":"l","type":"f32"}], returns: 'f32' },
  sdScHub: { params: [{"name":"p","type":"vec3"},{"name":"z0","type":"f32"},{"name":"h","type":"f32"},{"name":"R","type":"f32"},{"name":"c","type":"vec2"},{"name":"r","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  sdScTriangleExtrusion: { params: [{"name":"p","type":"vec3"},{"name":"a","type":"vec2"},{"name":"b","type":"vec2"},{"name":"c","type":"vec2"},{"name":"z0","type":"f32"},{"name":"h","type":"f32"},{"name":"g","type":"f32"}], returns: 'f32' },
}
