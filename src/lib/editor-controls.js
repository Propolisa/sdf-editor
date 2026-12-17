/// BLENDER STYLE EDITING
import '@babylonjs/core/Debug/debugLayer'
import {
  Vector2,
  Vector3,
  Quaternion,
  Tools,
  Matrix,
  ActionManager,
  ExecuteCodeAction,
  Axis,
  PointerEventTypes,
  Camera,
  ArcRotateCamera,
} from '@babylonjs/core'
import { selectOnly, toggle, selectAll, deselectAll, roots } from './selection.js'
import { worldTransform } from './world-transform.js'
import { HW_SCALING } from './defaults'
import { nextTick, toRef, watch } from 'vue'

/** pick(x, y): the shape id at a point in CSS pixels of the canvas, 0 for none, as a promise; holder: the selection's
 * handle (selection.js createHandle) */
export function setupEditorView(scene, camera, global_settings, state, sdf_scene, pick, holder, gestures) {
  const engine = scene.getEngine()
  // --- Transform State Machine Integration with Realtime Preview ---
  // We'll work with sphereGlass as the selected mesh.
  var selectedMesh = null

  // the header Blender shows while transforming: the amount, typed text in brackets, and the constraint
  const metres = (v) => `${v.toFixed(4)} m`
  function headerOf({ mode, axis, local, shown, inputStr }) {
    const along = axis ? ` along ${local ? "local" : "global"} ${axis.toUpperCase()}` : ""
    const typed = inputStr ? `[${inputStr}|] = ` : ""
    if (Array.isArray(shown)) return `D: ${shown.map(metres).join(" | ")} (${metres(Math.hypot(...shown))})`
    if (mode === "translate") return `D: ${typed}${metres(shown)} (${metres(Math.abs(shown))})${along}`
    if (mode === "rotate") return `Rot: ${typed}${shown.toFixed(2)}°${along}`
    return axis ? `Scale: ${typed}${shown.toFixed(4)}${along}` : `Scale X: ${typed}${shown.toFixed(4)}  Y: ${shown.toFixed(4)}  Z: ${shown.toFixed(4)}`
  }

  function TransformState() {
    holder?.release()
    state.transforming = false
    state.transform_header = ""
    return {
      mode: null, // "rotate", "scale", "translate"
      axis: null, // "x", "y", "z" or null
      amount: 0, // Scalar value (either from keyboard or computed from mouse)
      inputStr: '', // String input from numeric keys (if any)
      local: false, // the axis is the nodes' own
      tool: null, // the world transform being driven (world-transform.js)
      from: null, // the pointer where it began, in render pixels
      current: null, // the pointer now
    }
  }
  var transformState = TransformState()
  // a selection redraws the view, not the tree's program: it changes no shape
  const repaint = () => (state.trigger_redraw = Math.max(state.trigger_redraw, 3))

  // the selected node's handle, which the keyboard transforms move
  function select(id) {
    transformState = TransformState()
    selectedMesh = scene.getMeshByName('node_' + id)
    repaint()
  }

  // places the selection as the transform's mode, axis and the pointer or typed amount say
  function updateTransform() {
    const t = transformState
    if (!t.mode || !t.tool) return
    const typed = t.inputStr !== ''
    if (typed || t.current) t.shown = t.tool.set({ mode: t.mode, axis: t.axis, local: t.local, amount: typed ? t.amount : undefined, from: t.from, to: t.current })
    state.transform_header = headerOf({ ...t, shown: t.shown ?? (t.mode === 'scale' ? 1 : 0) })
    if (!typed && !t.current) return
    sdf_scene.onNeedsRedrawObservable.notifyObservers(true)
  }

  // Handle key events.
  // the shading Shift+Z goes back to from Wireframe
  let shadingBefore = null
  scene.actionManager = new ActionManager(scene)
  scene.actionManager.registerAction(
    new ExecuteCodeAction(ActionManager.OnKeyDownTrigger, function (evt) {
      var key = evt.sourceEvent.key
      var lowerKey = key.toLowerCase()

      if (lowerKey === 'delete') {
        transformState = TransformState()
        for (const node of roots(state, sdf_scene)) sdf_scene.removeNodeById(node.id)
        deselectAll(state)
        return
      }

      // Ctrl G as Blender's: the selection grouped in a combination picked from the menu
      if (lowerKey === 'g' && (evt.sourceEvent.ctrlKey || evt.sourceEvent.metaKey) && !transformState.mode) {
        evt.sourceEvent.preventDefault()
        state.group = (state.group ?? 0) + 1
        return
      }
      // B a box, C a circle to select with, as Blender's
      if ((lowerKey === 'b' || lowerKey === 'c') && !transformState.mode && !evt.sourceEvent.ctrlKey && !evt.sourceEvent.metaKey && !evt.sourceEvent.altKey) {
        gestures?.[lowerKey === 'b' ? 'box' : 'circle']()
        return
      }
      // H hides the selection in the viewport, Shift H the rest, Alt H shows all again, selected, as Blender's
      if (lowerKey === 'h' && !transformState.mode && !evt.sourceEvent.ctrlKey && !evt.sourceEvent.metaKey) {
        hideKey(evt.sourceEvent)
        return
      }

      if (lowerKey === 'a' && !transformState.mode && !evt.sourceEvent.ctrlKey && !evt.sourceEvent.metaKey) {
        if (evt.sourceEvent.shiftKey) {
          evt.sourceEvent.preventDefault()
          state.add = (state.add ?? 0) + 1
          return
        }
        if (evt.sourceEvent.altKey) deselectAll(state)
        else selectAll(state, sdf_scene)
        return
      }

      // shading as Blender's: Z the pie, Shift+Z Wireframe and back, Alt+Z X-ray
      if (lowerKey === 'z' && !transformState.mode && !evt.sourceEvent.ctrlKey && !evt.sourceEvent.metaKey && !evt.sourceEvent.repeat) {
        const display = global_settings.display
        if (evt.sourceEvent.altKey) display.wireframe.xray = display.wireframe.xray === false
        else if (evt.sourceEvent.shiftKey) {
          const back = display.shading === 'wireframe' ? (shadingBefore ?? 'solid') : 'wireframe'
          shadingBefore = display.shading === 'wireframe' ? null : display.shading
          display.shading = back
        } else state.pie = (state.pie ?? 0) + 1
        evt.sourceEvent.preventDefault()
        return
      }

      if (lowerKey === 'i' && evt.sourceEvent.ctrlKey && evt.sourceEvent.altKey) {
        if (scene.debugLayer.isVisible()) {
          scene.debugLayer.hide()
        } else {
          import('@babylonjs/inspector').then(() => scene.debugLayer.show())
        }
      }

      if (lowerKey === 'd' && evt.sourceEvent.shiftKey) {
        const copies = roots(state, sdf_scene).map((node) => sdf_scene.duplicateNode(node.id, true))
        if (copies.length) {
          transformState = TransformState()
          state.selection = copies.map((c) => c.id)
          state.selected_shape_id = copies.at(-1).id
          // as Blender's, the copies move with the mouse: once the selection has followed them, which ends a transform
          nextTick(() => handleKey('g'))
        }
      }
    }),
  )

  function hideKey(event) {
    if (event.altKey) {
      const shown = []
      sdf_scene.traverse((node) => node.hidden?.viewport && (node.setHidden('viewport', false), shown.push(node.id)))
      if (shown.length) ((state.selection = shown), (state.selected_shape_id = shown.at(-1)))
      return
    }
    const tops = roots(state, sdf_scene)
    const hiding = event.shiftKey ? unselectedPeers(tops) : tops
    for (const node of hiding) node.setHidden('viewport', true)
    if (!event.shiftKey) deselectAll(state)
  }
  // the nodes beside the selection's, up to the root, that hold none of it: what Shift H hides
  function unselectedPeers(tops) {
    const chosen = new Set(tops), above = new Set()
    for (const node of tops) for (let n = node.parent; n; n = n.parent) above.add(n)
    const out = []
    for (const n of above) for (const c of n.children) if (!above.has(c) && !chosen.has(c)) out.push(c)
    return out
  }

  function handleKey(key, event) {
    var lowerKey = key.toLowerCase()
    if (
      ['r', 's', 'g'].includes(lowerKey) &&
      !event?.ctrlKey &&
      !event?.metaKey &&
      !event?.altKey &&
      !event?.shiftKey
    ) {
      // Start a transform operation and clear any previous numeric input.
      transformState = TransformState()
      const nodes = roots(state, sdf_scene)
      if (!nodes.length) return
      transformState.mode = lowerKey === 'r' ? 'rotate' : lowerKey === 's' ? 'scale' : 'translate'
      transformState.tool = worldTransform({ scene, camera, nodes })
      state.transforming = true
      transformState.from = pointerAt ?? transformState.tool.pivot
      updateTransform()
    } else if (['x', 'y', 'z'].includes(lowerKey)) {
      // as Blender's: an axis, then the same key for the nodes' own axis, then none
      const t = transformState
      if (t.axis !== lowerKey) Object.assign(t, { axis: lowerKey, local: false })
      else if (!t.local) t.local = true
      else Object.assign(t, { axis: null, local: false })
      updateTransform()
    } else if (lowerKey === 'backspace') {
      if (transformState.inputStr.length > 0) {
        transformState.inputStr = transformState.inputStr.slice(0, -1)
      }
      transformState.amount =
        transformState.inputStr === '' ? undefined : parseFloat(transformState.inputStr)
      updateTransform()
    } else if (lowerKey === 'enter') {
      transformState = TransformState()
    } else if (lowerKey === '-' && transformState.mode) {
      transformState.inputStr = transformState.inputStr.startsWith('-') ? transformState.inputStr.slice(1) : '-' + transformState.inputStr
      transformState.amount = parseFloat(transformState.inputStr) || undefined
      updateTransform()
    } else if (lowerKey === 'escape') {
      cancelTransform()
    } else if (!isNaN(parseInt(key)) || lowerKey === '.') {
      transformState.inputStr += key
      transformState.amount = parseFloat(transformState.inputStr)
      updateTransform()
    }
  }

  // puts the selection back where the transform found it
  function cancelTransform() {
    if (transformState.tool) {
      transformState.tool.cancel()
      sdf_scene.onNeedsRedrawObservable.notifyObservers(true)
    }
    transformState = TransformState()
  }

  scene.actionManager.registerAction(
    new ExecuteCodeAction(ActionManager.OnKeyDownTrigger, function (evt) {
      var key = evt.sourceEvent.key

      handleKey(key, evt.sourceEvent)
    }),
  )

   watch(
    toRef(state, 'selected_shape_id'),
    (newValue, oldValue) => {
      sdf_scene.onNodeSelectedObservable.notifyObservers([newValue, oldValue])
      
      select(newValue)
    },
    { immediate: true },
  )


  const canvasEl = engine.getRenderingCanvas()
  // assume canvasEl, scene, sdf_scene, state, transformState, TransformState, toRef, PointerEventTypes are all in scope

// 1) define your handlers
// a click selects what is under it then, not what the last hover found; a drag (an orbit) selects nothing
let pressedAt = null
const press = (e) => (pressedAt = [e.clientX, e.clientY])
async function handleCanvasClick(event) {
  const dragged = pressedAt && Math.hypot(event.clientX - pressedAt[0], event.clientY - pressedAt[1]) > 4
  if (!transformState.mode && !dragged) {
    const id = await pick(event.offsetX, event.offsetY)
    if (id !== undefined) (event.shiftKey ? toggle : selectOnly)(state, id)
  }
  if (transformState.mode) {
    transformState = new TransformState();
  }
  repaint()
}


// 2) attach to the canvas element
canvasEl.addEventListener('click', handleCanvasClick);
canvasEl.addEventListener('pointerdown', press);
// the view takes the keys as the pointer enters it, as Blender's areas do, unless a field is being typed in
const focusView = () => document.activeElement?.closest?.('input, textarea, [contenteditable]') || canvasEl.focus({ preventScroll: true })
canvasEl.addEventListener('pointerenter', focusView);

// 3) remove them when the scene is disposed
scene.onDisposeObservable.add(() => {
  canvasEl.removeEventListener('click', handleCanvasClick);
  canvasEl.removeEventListener('pointerdown', press);
  canvasEl.removeEventListener('pointerenter', focusView);
});

  canvasEl.tabIndex = 0

  // scene.onPointerObservable.add((pointerInfo) => {
  //   if (pointerInfo.type === PointerEventTypes.POINTERTAP) {
  //     sdf_scene.onNeedsRedrawObservable.notifyObservers(true)
  //     if (!transformState.mode) {
  //       let ssid = toRef(state, 'selected_shape_id')
  //       ssid.value = toRef(state, 'selected_shape_id_buffer').value
  //     }
  //     console.log('Transform state cleared due to pointer click')
  //     if (transformState.mode) {
  //       transformState = new TransformState()
  //     }
  //   }
  //   if (pointerInfo.type === PointerEventTypes.POINTERUP) {
  //     sdf_scene.onNeedsRedrawObservable.notifyObservers(true)
  //   }
  // })

  // Handle pointer movement in screen space.
  // the pointer in the canvas's render pixels, as the view projects points
  let pointerAt = null
  scene.onPointerMove = function (evt) {
    const r = canvasEl.getBoundingClientRect()
    pointerAt = new Vector2(((evt.clientX - r.left) * engine.getRenderWidth()) / r.width, ((evt.clientY - r.top) * engine.getRenderHeight()) / r.height)
    if (!transformState.mode) return
    transformState.current = pointerAt
    if (transformState.inputStr === '') updateTransform()
  }

  // ─── Blender-style numpad navigation ───
  // (place this *inside* setupEditorView, just before its closing `}`)
  const cameraState = {
    initial: {
      alpha: camera.alpha,
      beta: camera.beta,
      radius: camera.radius,
      target: camera.getTarget().clone(),
      mode: camera.mode,
    },
    backup: null,
    lastView: null,
  }

  function backupCamera() {
    cameraState.backup = {
      alpha: camera.alpha,
      beta: camera.beta,
      radius: camera.radius,
      target: camera.getTarget().clone(),
      mode: camera.mode,
    }
  }

  function restoreCamera() {
    if (!cameraState.backup) {
      return
    }
    camera.alpha = cameraState.backup.alpha
    camera.beta = cameraState.backup.beta
    camera.radius = cameraState.backup.radius
    camera.setTarget(cameraState.backup.target)
    setMode(cameraState.backup.mode)
  }

  // the near clip of a perspective view: Blender's 1 cm at a 2 m orbit, in step with the orbit, so a mesh near the eye
  // is drawn as the SDF is and depth keeps its precision far out
  const perspectiveNear = () => Math.min(Math.max(camera.radius * 0.005, 1e-4), 1)
  // as Blender's, an orthographic view clips as far before the eye as half its reach beyond
  const setMode = (mode) => {
    camera.mode = mode
    camera.minZ = mode === Camera.ORTHOGRAPHIC_CAMERA ? -camera.maxZ / 2 : perspectiveNear()
  }
  function toggleView(view) {
    if (cameraState.lastView === view) {
      restoreCamera()
      cameraState.lastView = null
    } else {
      backupCamera()
      applyView(view)
      cameraState.lastView = view
    }
  }

  function applyView(view) {
    if (['front', 'back', 'left', 'right', 'top', 'bottom'].includes(view)) {
      // camera.mode = Camera.ORTHOGRAPHIC_CAMERA
    }
    switch (view) {
      case 'front':
        camera.alpha = 0
        camera.beta = Math.PI / 2
        break
      case 'back':
        camera.alpha = Math.PI
        camera.beta = Math.PI / 2
        break
      case 'right':
        camera.alpha = Math.PI / 2
        camera.beta = Math.PI / 2
        break
      case 'left':
        camera.alpha = -Math.PI / 2
        camera.beta = Math.PI / 2
        break
      case 'top':
        camera.alpha = 0
        camera.beta = 0
        break
      case 'bottom':
        camera.alpha = 0
        camera.beta = Math.PI
        break
      case 'camera':
        camera.alpha = cameraState.initial.alpha
        camera.beta = cameraState.initial.beta
        camera.radius = cameraState.initial.radius
        camera.setTarget(cameraState.initial.target)
        setMode(cameraState.initial.mode)
        break
    }
  }

  function toggleOrtho() {
    if (camera.mode === Camera.PERSPECTIVE_CAMERA) {
      const H = Math.tan(camera.fov / 2) * camera.radius
      const aspect = scene.getEngine().getAspectRatio(camera, true)
      setMode(Camera.ORTHOGRAPHIC_CAMERA)
      camera.orthoLeft = -H * aspect
      camera.orthoRight = H * aspect
      camera.orthoTop = H
      camera.orthoBottom = -H
    } else {
      const H = camera.orthoTop
      camera.radius = H / Math.tan(camera.fov / 2)
      setMode(Camera.PERSPECTIVE_CAMERA)
    }
  }

  function rotateView(dir) {
    const step = Tools.ToRadians(15)
    switch (dir) {
      case 'left':
        camera.alpha -= step
        break
      case 'right':
        camera.alpha += step
        break
      case 'up':
        camera.beta = Math.max(0.01, camera.beta - step)
        break
      case 'down':
        camera.beta = Math.min(Math.PI - 0.01, camera.beta + step)
        break
    }
  }

  function panView(dir) {
    const step = camera.radius * 0.1
    const target = camera.getTarget().clone()
    const up = camera.upVector.clone()
    const dirVec = camera.position.subtract(target).normalize()
    const right = Vector3.Cross(dirVec, up).normalize()
    switch (dir) {
      case 'left':
        target.addInPlace(right.scale(-step))
        break
      case 'right':
        target.addInPlace(right.scale(step))
        break
      case 'up':
        target.addInPlace(up.scale(step))
        break
      case 'down':
        target.addInPlace(up.scale(-step))
        break
    }
    camera.setTarget(target)
  }

  function zoomOnSelection() {
    if (!selectedMesh) {
      return
    }
    const info = selectedMesh.getBoundingInfo()
    const center = info.boundingSphere.centerWorld.clone()
    const radius = info.boundingSphere.radiusWorld
    backupCamera()
    camera.setTarget(center)
    camera.radius = radius * 3
    cameraState.lastView = null
  }

  function setCameraToViewport() {
    cameraState.initial = {
      alpha: camera.alpha,
      beta: camera.beta,
      radius: camera.radius,
      target: camera.getTarget().clone(),
      mode: camera.mode,
    }
  }

  scene.actionManager.registerAction(
    new ExecuteCodeAction(ActionManager.OnKeyUpTrigger, function (evt) {
      const k = evt.sourceEvent.key.toLowerCase()
      const ctrl = evt.sourceEvent.ctrlKey
      const alt = evt.sourceEvent.altKey
      if (transformState.mode) {
        return
      }
      camera.inertialAlphaOffset = 0
      camera.inertialBetaOffset = 0

      switch (k) {
        case '1':
          toggleView(ctrl ? 'back' : 'front')
          break
        case '3':
          toggleView(ctrl ? 'right' : 'left')
          break
        case '7':
          toggleView(ctrl ? 'bottom' : 'top')
          break
        case '5':
          toggleOrtho()
          break
        case '0':
          if (ctrl && alt) setCameraToViewport()
          else toggleView('camera')
          break
        case '2':
          ctrl ? panView('up') : rotateView('up')
          break
        case '4':
          ctrl ? panView('left') : rotateView('left')
          break
        case '6':
          ctrl ? panView('right') : rotateView('right')
          break
        case '8':
          ctrl ? panView('down') : rotateView('down')
          break
        case '/':
          /* local-view toggle */ break
        case '.':
          zoomOnSelection()
          break
        case '+':
          camera.radius *= 0.8
          break
      }
    }),
  )

  // The wheel as Blender's: a notch zooms by a fixed factor, eased over a few frames with no glide; Ctrl+wheel pans
  // across and Shift+wheel up and down. A trackpad's pinch comes as Ctrl+wheel in fractions of a notch, and zooms.
  camera.inputs.removeByType('ArcRotateCameraMouseWheelInput')
  // a mouse's notch comes as a large delta (100 to 150 as the display scales), a trackpad's motion as many small ones
  const NOTCH = 120
  const SMOOTH = 50
  const ZOOM_STEP = 1.2
  const PAN_STEP = 0.1
  const EASE_MS = 40
  // the zoom still to apply, as a log factor
  let zoomLeft = 0
  const notchesOf = (d, mode) => {
    if (mode === 1) return d / 3
    if (mode === 2) return d * 10
    return Math.abs(d) < SMOOTH ? d / NOTCH : Math.sign(d) * Math.max(1, Math.round(Math.abs(d) / NOTCH))
  }
  const pinching = (e) => e.ctrlKey && e.deltaMode === 0 && Math.abs(e.deltaY) < SMOOTH
  // half the view's height at its target, in world units
  const halfHeight = () => (camera.mode === Camera.ORTHOGRAPHIC_CAMERA ? (camera.orthoTop - camera.orthoBottom) / 2 : camera.radius * Math.tan(camera.fov / 2))
  function zoomBy(factor) {
    if (camera.mode !== Camera.ORTHOGRAPHIC_CAMERA) return (camera.radius = Math.max(camera.lowerRadiusLimit ?? 0, camera.radius * factor))
    camera.orthoLeft *= factor
    camera.orthoRight *= factor
    camera.orthoTop *= factor
    camera.orthoBottom *= factor
  }
  // a drag pans the point under the pointer, at the target's depth, along with it, as Blender's: no glide
  camera.panningInertia = 0
  scene.onBeforeRenderObservable.add(() => {
    camera.panningSensibility = canvasEl.clientHeight / (2 * halfHeight())
    if (camera.mode !== Camera.ORTHOGRAPHIC_CAMERA) camera.minZ = perspectiveNear()
  })
  function panBy(x, y) {
    const step = halfHeight() * PAN_STEP
    const right = camera.getDirection(Vector3.Right())
    const up = camera.getDirection(Vector3.Up())
    // in place: assigning a target turns the camera to face it from where it stands
    camera.target.addInPlace(right.scale(x * step).addInPlace(up.scale(y * step)))
  }
  canvasEl.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      const n = notchesOf(e.deltaY, e.deltaMode)
      state.trigger_redraw = Math.max(state.trigger_redraw, 3)
      if (pinching(e) || !(e.ctrlKey || e.shiftKey)) zoomLeft += Math.log(ZOOM_STEP) * n
      else if (e.ctrlKey) panBy(n, 0)
      else panBy(0, -(e.deltaY ? n : notchesOf(e.deltaX, e.deltaMode)))
    },
    { passive: false },
  )
  // eased by the clock: the engine's frame time leaves out frames skipped while the GPU is busy
  let easedAt = 0
  scene.onBeforeRenderObservable.add(() => {
    const now = performance.now()
    const elapsed = Math.min(now - easedAt, 100)
    easedAt = now
    if (Math.abs(zoomLeft) < 1e-4) return (zoomLeft = 0)
    const step = zoomLeft * (1 - Math.exp(-elapsed / EASE_MS))
    zoomBy(Math.exp(step))
    zoomLeft -= step
  })
}
