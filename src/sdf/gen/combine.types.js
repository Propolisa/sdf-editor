// Generated from src/sdf/ops/combine.js by scripts/build-sdf.mjs: do not edit.
export const TYPES = {
  opUnion: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"}], returns: 'f32' },
  opSubtract: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"}], returns: 'f32' },
  opIntersect: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"}], returns: 'f32' },
  opChamferUnion: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"r","type":"f32"}], returns: 'f32' },
  opChamferSubtract: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"r","type":"f32"}], returns: 'f32' },
  opChamferIntersect: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"r","type":"f32"}], returns: 'f32' },
  opSmoothUnion: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opSmoothSubtract: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opSmoothIntersect: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opDisplace: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"}], returns: 'f32' },
  opUnionShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opSubtractShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opIntersectShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opSmoothUnionShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opSmoothSubtractShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
  opSmoothIntersectShare: { params: [{"name":"d1","type":"f32"},{"name":"d2","type":"f32"},{"name":"k","type":"f32"}], returns: 'f32' },
}
