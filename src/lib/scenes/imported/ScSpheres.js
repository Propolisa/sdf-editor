// Spheres of Sphere Carving (github.com/H-Schott/SphereCarvingRelease), shape in src/code/src/sdf.cpp.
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
export const ScSpheres = {"op":"opUnion","args":{},"material":{},"modifiers":[],"children":[{"op":"sdSphere","args":{"r":0.15},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTranslate","args":{"t":[0.2,0.3,0.5]}}]},{"op":"sdSphere","args":{"r":0.1},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTranslate","args":{"t":[0.3,-0.3,0.1]}}]},{"op":"sdSphere","args":{"r":0.2},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTranslate","args":{"t":[-0.2,0,-0.4]}}]},{"op":"sdSphere","args":{"r":0.05},"material":{"r":0.8,"g":0.8,"b":0.8,"a":1},"modifiers":[{"op":"opTranslate","args":{"t":[-0.4,-0.6,-0.2]}}]}]}
