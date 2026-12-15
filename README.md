# SDF Editor

An editor for signed distance fields. Built on the amazing Babylon.js framework.

## The SDF core

`babylon-sdf-editor/sdf` (src/sdf/index.js) compiles a scene to a program, prunes it per cell, and answers it on the CPU
(`distanceOf`, `normalOf`, `evaluate`) or in WGSL and GLSL (`interpreter`, `specialised`, `cellReads`). Every query
takes points in the program's own frame, the space its scene is written in. Prune once in that rest space with
`pruneCells(program)`, then move each query point into it before asking. Near the surface a pruned answer equals the
whole program's exactly; further out it may be a bound, of the same sign and never further from zero.

`babylon-sdf-editor/sdf/babylon` draws a scene into a Babylon camera. `createRaymarcher({ scene, camera, settings })`
takes @babylonjs/core; `sdf/babylon/raymarch` takes Babylon's classes as `B`, for the global babylonjs build. On WebGPU
the cells are built on the device after each `setTree(tree)`, on WebGL in a worker. `setTree(tree, { prune: false })`
builds none, for a tree whose values change every frame. `occluded: false` draws the SDF over the meshes, with no depth
pass.

## Install the dependencies
```bash
yarn
# or
npm install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)
```bash
quasar dev
```


### Lint the files
```bash
yarn lint
# or
npm run lint
```


### Format the files
```bash
yarn format
# or
npm run format
```


### Build the app for production
```bash
quasar build
```

### Customize the configuration
See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-js).
# sdf-editor
