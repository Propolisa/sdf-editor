// Cad1 of Sphere Carving (github.com/H-Schott/SphereCarvingRelease), shape in src/code/src/sdf.cpp.
// Licence: MIT. Copyright (c) 2023 Schott.
// Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
// documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
// rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
// Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
// WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
// COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
// Written by scripts/import-scenes.mjs.
export const ScCad1 = {"op":"opSubtract","args":{},"material":{},"modifiers":[],"children":[{"op":"sdBox","args":{"b":[0.3,0.6,1]},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[]},{"op":"sdBox","args":{"b":[0.3,0.6,0.1]},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTranslate","args":{"t":[0.2,-0.4,0]}}]},{"op":"sdVerticalCylinder","args":{"h":0.4,"r":0.5},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTransform","args":{"transform":[0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]}}]},{"op":"sdVerticalCylinder","args":{"h":4,"r":0.1},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTransform","args":{"transform":[0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]}},{"op":"opTranslate","args":{"t":[-0.85,0,-0.45]}}]},{"op":"sdVerticalCylinder","args":{"h":0.4,"r":0.1},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTransform","args":{"transform":[0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]}},{"op":"opTranslate","args":{"t":[0.85,0,-0.45]}}]},{"op":"sdVerticalCylinder","args":{"h":0.4,"r":0.1},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTransform","args":{"transform":[0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]}},{"op":"opTranslate","args":{"t":[-0.85,0,0.45]}}]},{"op":"sdVerticalCylinder","args":{"h":0.4,"r":0.1},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTransform","args":{"transform":[0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]}},{"op":"opTranslate","args":{"t":[0.85,0,0.45]}}]}]}
