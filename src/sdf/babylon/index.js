// The raymarcher on @babylonjs/core. Where Babylon is the global babylonjs build, give createRaymarcher in
// ./raymarch.js that build as B instead.
import { EffectRenderer, EffectWrapper } from '@babylonjs/core/Materials/effectRenderer'
import { PostProcess } from '@babylonjs/core/PostProcesses/postProcess'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import { ShaderLanguage } from '@babylonjs/core/Materials/shaderLanguage'
import { Constants } from '@babylonjs/core/Engines/constants'
import { Camera } from '@babylonjs/core/Cameras/camera'
import { Matrix, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Viewport } from '@babylonjs/core/Maths/math.viewport'
import '@babylonjs/core/Shaders/postprocess.vertex'
import '@babylonjs/core/ShadersWGSL/postprocess.vertex'
import '@babylonjs/core/Rendering/depthRendererSceneComponent'
import '@babylonjs/core/Engines/Extensions/engine.multiRender'
import '@babylonjs/core/Engines/WebGPU/Extensions/engine.multiRender'
import { createRaymarcher as create } from './raymarch.js'

const B = { Matrix, EffectRenderer, EffectWrapper, PostProcess, ShaderStore, ShaderLanguage, Constants, Camera, Vector3, Viewport }

/** createRaymarcher in ./raymarch.js, given @babylonjs/core */
export const createRaymarcher = (options) => create({ B, ...options })
