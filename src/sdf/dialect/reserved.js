// words a function's local might take that WGSL or GLSL reserve, renamed with a trailing _
const RESERVED = new Set(
  'alias break case const continue continuing default discard else enable false fn for if let loop override return struct switch true var while select step mix in out inout uniform float int uint bool vec2 vec3 vec4 mat2 mat3 mat4 sampler2D texture sample input output main lowp mediump highp precision flat smooth centroid invariant layout attribute varying f32 i32 u32 vec2f vec3f vec4f mod active filter common partition'.split(' '),
)
export const ident = (name) => (RESERVED.has(name) ? `${name}_` : name)
export const float = (v) => {
  const s = String(v)
  return /[.e]/.test(s) ? (s.includes('e') && !s.includes('.') ? s.replace('e', '.0e') : s) : `${s}.0`
}
