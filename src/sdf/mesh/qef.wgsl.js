// Quadric error functions shared by dual contouring and simplification: the summed squared distances of a point from
// a set of planes, x' A x - 2 b' x + c, with x taken from a reference point.
export const QEF = /* wgsl */ `
// a x = b for a symmetric positive definite a, by its adjugate
fn solveDirect(a: mat3x3f, b: vec3f) -> vec3f {
  let adjugate = transpose(mat3x3f(cross(a[1], a[2]), cross(a[2], a[0]), cross(a[0], a[1])));
  return adjugate * b / dot(a[0], cross(a[1], a[2]));
}
// the least squares regularised toward the origin by weight (Tikhonov; Trettner and Kobbelt 2020)
fn solveRegularised(a: mat3x3f, b: vec3f, weight: f32) -> vec3f {
  return solveDirect(a + mat3x3f(weight, 0.0, 0.0, 0.0, weight, 0.0, 0.0, 0.0, weight), b);
}

// The least-squares solution of the symmetric system a x = b, by Jacobi rotations; directions the planes barely
// constrain (singular values under a tenth of the largest, so eigenvalues under a hundredth) are left at zero, so the
// solution stays near the reference point. Two directions kept are an edge, three a corner.
struct LeastSquares {
  x: vec3f,
  kept: u32,
}

fn solveSymmetric(a: mat3x3f, b: vec3f) -> LeastSquares {
  var d = a;
  var basis = mat3x3f(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
  let pairs = array<vec2i, 3>(vec2i(0, 1), vec2i(0, 2), vec2i(1, 2));
  for (var sweep = 0; sweep < 4; sweep++) {
    for (var k = 0; k < 3; k++) {
      let p = pairs[k].x;
      let q = pairs[k].y;
      if (abs(d[p][q]) < 1e-12) { continue; }
      let angle = 0.5 * atan2(2.0 * d[p][q], d[q][q] - d[p][p]);
      var rotation = mat3x3f(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
      rotation[p][p] = cos(angle);
      rotation[q][q] = cos(angle);
      rotation[q][p] = sin(angle);
      rotation[p][q] = -sin(angle);
      d = transpose(rotation) * d * rotation;
      basis = basis * rotation;
    }
  }
  let largest = max(abs(d[0][0]), max(abs(d[1][1]), abs(d[2][2])));
  let projected = transpose(basis) * b;
  var x = vec3f(0.0);
  var kept = 0u;
  for (var k = 0; k < 3; k++) {
    if (abs(d[k][k]) > 0.01 * largest) {
      x += basis[k] * (projected[k] / d[k][k]);
      kept++;
    }
  }
  return LeastSquares(x, kept);
}

// The least-squares solution with each axis whose held is 1 held at its value in at, the others free.
fn solveHolding(a: mat3x3f, b: vec3f, held: vec3f, at: vec3f) -> vec3f {
  let free = vec3f(1.0) - held;
  let freeOnly = mat3x3f(a[0] * free * free.x, a[1] * free * free.y, a[2] * free * free.z);
  return solveSymmetric(freeOnly, (b - a * (at * held)) * free).x * free + at * held;
}

fn quadricError(a: mat3x3f, b: vec3f, c: f32, x: vec3f) -> f32 { return dot(x, a * x) - 2.0 * dot(b, x) + c; }

// The quadric's minimum over the box from low to high: its free minimum if that lies inside, else the least error
// over the box's faces, edges and corners (Schaefer and Warren, "Dual Contouring: The Secret Sauce").
// Errors within a thousandth of the box's side squared count as equal, and the one nearer the reference is taken, as
// the free solution is the nearest of its equals.
fn minimumInBox(a: mat3x3f, b: vec3f, c: f32, low: vec3f, high: vec3f, free: vec3f) -> vec3f {
  var best = free;
  if (all(best >= low) && all(best <= high)) { return best; }
  let sameError = 1e-3 * (high.x - low.x) * (high.x - low.x);
  var bestError = 3.4e38;
  // each axis free (0), held at low (1) or held at high (2)
  for (var holding = 1; holding < 27; holding++) {
    let digits = vec3i(holding % 3, (holding / 3) % 3, holding / 9);
    let held = select(vec3f(0.0), vec3f(1.0), digits != vec3i(0));
    let x = clamp(solveHolding(a, b, held, select(low, high, digits == vec3i(2))), low, high);
    let error = quadricError(a, b, c, x);
    if (error < bestError - sameError || (error < bestError + sameError && dot(x, x) < dot(best, best))) {
      best = x;
      bestError = min(error, bestError);
    }
  }
  return best;
}

// A vertex's quadric about the vertex, kept as 3 vec4f: [a00 a01 a02 a11] [a12 a22 b.x b.y] [b.z c planes locked].
// planes counts the planes summed, so error / planes is their mean squared distance; a locked vertex never moves.
struct Quadric {
  a: mat3x3f,
  b: vec3f,
  c: f32,
  planes: f32,
  locked: bool,
}

fn quadricOf(q0: vec4f, q1: vec4f, q2: vec4f) -> Quadric {
  let a = mat3x3f(q0.x, q0.y, q0.z, q0.y, q0.w, q1.x, q0.z, q1.x, q1.y);
  return Quadric(a, vec3f(q1.zw, q2.x), q2.y, q2.z, q2.w > 0.5);
}

fn quadricParts(q: Quadric) -> array<vec4f, 3> {
  return array<vec4f, 3>(
    vec4f(q.a[0][0], q.a[0][1], q.a[0][2], q.a[1][1]),
    vec4f(q.a[1][2], q.a[2][2], q.b.x, q.b.y),
    vec4f(q.b.z, q.c, q.planes, select(0.0, 1.0, q.locked)),
  );
}

// The same quadric about a point moved by from its reference.
fn movedBy(q: Quadric, by: vec3f) -> Quadric {
  return Quadric(q.a, q.b - q.a * by, quadricError(q.a, q.b, q.c, by), q.planes, q.locked);
}
`
