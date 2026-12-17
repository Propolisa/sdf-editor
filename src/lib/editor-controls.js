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
import { HW_SCALING } from './defaults'
import { nextTick, toRef, watch } from 'vue'

/** pick(x, y): the shape id at a point in CSS pixels of the canvas, 0 for none, as a promise; holder: the selection's
 * handle (selection.js createHandle) */
export function setupEditorView(scene, camera, global_settings, state, sdf_scene, pick, holder, gestures) {
  const engine = scene.getEngine()
  // --- Transform State Machine Integration with Realtime Preview ---
  // We'll work with sphereGlass as the selected mesh.
  var selectedMesh = null

  function TransformState() {
    holder?.release()
    return {
      mode: null, // "rotate", "scale", "translate"
      axis: null, // "x", "y", "z" or null
      amount: 0, // Scalar value (either from keyboard or computed from mouse)
      inputStr: '', // String input from numeric keys (if any)
      startMatrix: null, // Backup of the world matrix at the start of the transform
      startScreenPos: null, // Screen-space starting pointer position (Vector2)
      baseScreenPos: null, // Captured pointer position when the transform is initiated
      initialRotationAngle: undefined, // (For rotation) saved initial arc angle (radians) after threshold is met
      baseDistance: undefined, // (For scaling) initial distance from the mesh center in screen space
      baseMeshScreenPos: null, // (For translation) the initial screen position of the mesh center
      mouseTranslation: Vector3.Zero(), // (For free translate) computed offset in world space
      currentScreenPos: null, // Current pointer position (updated on pointer move)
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

  // Helper to compute a flip factor based on the mesh-to-camera orientation relative to an axis.
  function getFlipFactor(axisVector, mesh) {
    var meshCenter = mesh.getBoundingInfo().boundingSphere.center
    var cameraToMesh = Vector3.Normalize(meshCenter.subtract(camera.position))
    return Vector3.Dot(cameraToMesh, axisVector) < 0 ? -1 : 1
  }

  function updateTransform() {
    // nothing to do until a mode & matrix are set
    if (!transformState.mode || !transformState.startMatrix) {
      return
    }

    // for translate, we need both baseScreenPos and currentScreenPos
    const typed = transformState.inputStr !== ''
    if (
      transformState.mode === 'translate' &&
      !typed &&
      (!transformState.baseScreenPos || !transformState.currentScreenPos)
    ) {
      return
    }

    var origScale = new Vector3(),
      origRotation = new Quaternion(),
      origTranslation = new Vector3()
    transformState.startMatrix.decompose(origScale, origRotation, origTranslation)
    var newMatrix
    if (transformState.mode === 'rotate') {
      var angleDeg = transformState.amount || 0
      var angle = Tools.ToRadians(angleDeg)
      var axisVector
      if (transformState.axis) {
        axisVector =
          transformState.axis === 'x' ? Axis.X : transformState.axis === 'y' ? Axis.Y : Axis.Z
        angle *= getFlipFactor(axisVector, selectedMesh)
      } else {
        axisVector = Vector3.Normalize(camera.getTarget().subtract(camera.position))
      }
      var deltaQuat = Quaternion.RotationAxis(axisVector, angle)
      var newRotation = deltaQuat.multiply(origRotation)
      newMatrix = Matrix.Compose(origScale, newRotation, origTranslation)
    } else if (transformState.mode === 'scale') {
      var newScale
      // isNumericInput = did the user type digits?  (inputStr non-empty)
      var isNumericInput = transformState.inputStr !== ''
      // amt = the raw number they typed, or the interactive “1 + delta” factor
      var amt = transformState.amount == null ? 1 : transformState.amount

      if (!isNumericInput) {
        // —— interactive, relative scaling ——
        // amt around 1.0, so origScale*1 === no jump
        if (transformState.axis === 'x') {
          newScale = origScale.multiplyByFloats(amt, 1, 1)
        } else if (transformState.axis === 'y') {
          newScale = origScale.multiplyByFloats(1, amt, 1)
        } else if (transformState.axis === 'z') {
          newScale = origScale.multiplyByFloats(1, 1, amt)
        } else {
          newScale = origScale.scale(amt)
        }
      } else {
        // —— absolute, from numeric entry ——
        // typing “2” gives you exactly scale=2
        if (transformState.axis === 'x') {
          newScale = new Vector3(amt, origScale.y, origScale.z)
        } else if (transformState.axis === 'y') {
          newScale = new Vector3(origScale.x, amt, origScale.z)
        } else if (transformState.axis === 'z') {
          newScale = new Vector3(origScale.x, origScale.y, amt)
        } else {
          newScale = new Vector3(amt, amt, amt)
        }
      }

      newMatrix = Matrix.Compose(newScale, origRotation, origTranslation)
    } else if (transformState.mode === 'translate') {
      var newTranslation
      if (typed) {
        // a typed distance moves along the axis, X when none is chosen, as in Blender
        var along = { x: Vector3.Right(), y: Vector3.Up(), z: Vector3.Forward() }[transformState.axis ?? 'x']
        newTranslation = origTranslation.add(along.scale(transformState.amount || 0))
      } else if (transformState.axis) {
        var meshCenter = selectedMesh.getBoundingInfo().boundingSphere.center
        var projectedCenter = Vector3.Project(
          meshCenter,
          Matrix.Identity(),
          scene.getTransformMatrix(),
          camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
        )
        var centerScreen = new Vector2(projectedCenter.x, projectedCenter.y)
        var candidateVector
        if (transformState.axis === 'x') candidateVector = Vector3.Right()
        else if (transformState.axis === 'y') candidateVector = Vector3.Up()
        else if (transformState.axis === 'z') candidateVector = Vector3.Forward()
        var candidateEndWorld = meshCenter.add(candidateVector)
        var projectedCandidate = Vector3.Project(
          candidateEndWorld,
          Matrix.Identity(),
          scene.getTransformMatrix(),
          camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
        )
        var candidateScreenDir = new Vector2(projectedCandidate.x, projectedCandidate.y)
          .subtract(centerScreen)
          .normalize()
        var offset = transformState.currentScreenPos.subtract(transformState.baseScreenPos)
        var scalar = Vector2.Dot(offset, candidateScreenDir)
        scalar *= getFlipFactor(candidateVector, selectedMesh)
        var factor = 0.01
        transformState.amount = scalar * factor
        var delta =
          transformState.axis === 'x'
            ? Vector3.Right().scale(transformState.amount)
            : transformState.axis === 'y'
              ? Vector3.Up().scale(transformState.amount)
              : Vector3.Forward().scale(transformState.amount)
        newTranslation = origTranslation.add(delta)
      } else {
        // Free translation: compute world delta from screen movement.
        var meshCenter = selectedMesh.getBoundingInfo().boundingSphere.center
        var projectedCenter = Vector3.Project(
          meshCenter,
          Matrix.Identity(),
          scene.getTransformMatrix(),
          camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
        )
        var depth = projectedCenter.z
        var viewMatrix = camera.getViewMatrix()
        var projectionMatrix = camera.getProjectionMatrix()
        var startWorld = Vector3.Unproject(
          new Vector3(transformState.baseScreenPos.x, transformState.baseScreenPos.y, depth),
          engine.getRenderWidth(),
          engine.getRenderHeight(),
          Matrix.Identity(),
          viewMatrix,
          projectionMatrix,
        )
        var currentWorld = Vector3.Unproject(
          new Vector3(transformState.currentScreenPos.x, transformState.currentScreenPos.y, depth),
          engine.getRenderWidth(),
          engine.getRenderHeight(),
          Matrix.Identity(),
          viewMatrix,
          projectionMatrix,
        )
        transformState.mouseTranslation = currentWorld.subtract(startWorld)
        newTranslation = origTranslation.add(transformState.mouseTranslation)
      }
      newMatrix = Matrix.Compose(origScale, origRotation, newTranslation)
    }
    var newScale = new Vector3(),
      newRotation = new Quaternion(),
      newTranslation = new Vector3()
    newMatrix.decompose(newScale, newRotation, newTranslation)

    const ε = 1e-5

    // 1) Scale: only update if the distance is greater than ε
    if (Vector3.Distance(selectedMesh.scaling, newScale) > ε) {
      selectedMesh.scaling.copyFrom(newScale)
    }

    // 2) Rotation: only update if the quaternions differ by more than ε
    if (!selectedMesh.rotationQuaternion) {
      // if coming from Euler-angles, make sure we have a quaternion first
      selectedMesh.rotationQuaternion = Quaternion.FromEulerVector(selectedMesh.rotation)
    }
    // Dot-product ≈1 means nearly identical orientation
    const dot = Math.abs(Quaternion.Dot(selectedMesh.rotationQuaternion, newRotation))
    if (dot < 1 - ε) {
      selectedMesh.rotationQuaternion.copyFrom(newRotation)
    }

    // 3) Translation: only update if the distance is greater than ε
    if (Vector3.Distance(selectedMesh.position, newTranslation) > ε) {
      selectedMesh.position.copyFrom(newTranslation)
    }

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
      selectedMesh = holder.handle()
      if (!selectedMesh) return
      holder.hold()
      transformState.mode = lowerKey === 'r' ? 'rotate' : lowerKey === 's' ? 'scale' : 'translate'
      transformState.startMatrix = selectedMesh.getWorldMatrix().clone()
      transformState.inputStr = ''
      transformState.amount = undefined
      transformState.startScreenPos = null
      transformState.baseScreenPos = null
      transformState.initialRotationAngle = undefined
      transformState.baseDistance = undefined
      transformState.baseMeshScreenPos = null
      transformState.mouseTranslation = Vector3.Zero()
      transformState.currentScreenPos = null
      updateTransform()
    } else if (['x', 'y', 'z'].includes(lowerKey)) {
      transformState.axis = transformState.axis === lowerKey ? null : lowerKey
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
    if (transformState.startMatrix) {
      var origScale = new Vector3(),
        origRotation = new Quaternion(),
        origTranslation = new Vector3()
      transformState.startMatrix.decompose(origScale, origRotation, origTranslation)
      selectedMesh.scaling.copyFrom(origScale)
      if (!selectedMesh.rotationQuaternion) {
        selectedMesh.rotationQuaternion = Quaternion.FromEulerVector(selectedMesh.rotation)
      }
      selectedMesh.rotationQuaternion.copyFrom(origRotation)
      selectedMesh.position.copyFrom(origTranslation)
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
  scene.onPointerMove = function (evt) {
    var currentScreenPos = new Vector2(
      evt.clientX / scene.getEngine().getHardwareScalingLevel(),
      evt.clientY / scene.getEngine().getHardwareScalingLevel(),
    )
    transformState.currentScreenPos = currentScreenPos
    if (transformState.mode) {
      // Capture the initial pointer position if not already done.
      if (!transformState.baseScreenPos) {
        transformState.baseScreenPos = currentScreenPos.clone()
      }
      // --- Rotation ---
      if (transformState.mode === 'rotate' && transformState.inputStr === '') {
        var rotate_init_threshold = 5 // minimum movement in pixels to start rotation
        var offsetVec = currentScreenPos.subtract(transformState.baseScreenPos)
        if (offsetVec.length() < rotate_init_threshold) {
          return
        }
        if (transformState.initialRotationAngle === undefined) {
          transformState.initialRotationAngle = Math.atan2(offsetVec.y, offsetVec.x)
        }
        var currentAngle = Math.atan2(offsetVec.y, offsetVec.x)
        var deltaAngle = transformState.initialRotationAngle - currentAngle
        transformState.amount = Tools.ToDegrees(deltaAngle)
        updateTransform()
      }
      // --- Scaling ---
      else if (transformState.mode === 'scale' && transformState.inputStr === '') {
        var meshCenter = selectedMesh.getBoundingInfo().boundingSphere.center
        var projectedCenter = Vector3.Project(
          meshCenter,
          Matrix.Identity(),
          scene.getTransformMatrix(),
          camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
        )
        var centerScreen = new Vector2(projectedCenter.x, projectedCenter.y)
        if (transformState.axis) {
          // Axis-constrained scaling: compute the candidate axis in screen space.
          var candidateVector
          if (transformState.axis === 'x') candidateVector = Vector3.Right()
          else if (transformState.axis === 'y') candidateVector = Vector3.Up()
          else if (transformState.axis === 'z') candidateVector = Vector3.Forward()
          var candidateEndWorld = meshCenter.add(candidateVector)
          var projectedCandidate = Vector3.Project(
            candidateEndWorld,
            Matrix.Identity(),
            scene.getTransformMatrix(),
            camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
          )
          var candidateScreenDir = new Vector2(projectedCandidate.x, projectedCandidate.y)
            .subtract(centerScreen)
            .normalize()
          // Capture the initial absolute distance along the candidate axis.
          if (transformState.baseDistance === undefined) {
            transformState.baseDistance = Math.abs(
              Vector2.Dot(transformState.baseScreenPos.subtract(centerScreen), candidateScreenDir),
            )
          }
          var currentDistance = Math.abs(
            Vector2.Dot(currentScreenPos.subtract(centerScreen), candidateScreenDir),
          )
          var deltaDistance = currentDistance - transformState.baseDistance
          var factor = 0.005
          transformState.amount = 1 + deltaDistance * factor
          updateTransform()
        } else {
          // Uniform scaling: use the radial distance from the mesh center.
          if (transformState.baseDistance === undefined) {
            transformState.baseDistance = currentScreenPos.subtract(centerScreen).length()
          }
          var currentDistance = currentScreenPos.subtract(centerScreen).length()
          var deltaDistance = currentDistance - transformState.baseDistance
          var factor = 0.005

          transformState.amount = 1 + deltaDistance * factor
          updateTransform()
        }
      }
      // --- Translation ---
      else if (transformState.mode === 'translate' && transformState.inputStr === '') {
        if (transformState.axis) {
          var meshCenter = selectedMesh.getBoundingInfo().boundingSphere.center
          var projectedCenter = Vector3.Project(
            meshCenter,
            Matrix.Identity(),
            scene.getTransformMatrix(),
            camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
          )
          var centerScreen = new Vector2(projectedCenter.x, projectedCenter.y)
          var candidateVector
          if (transformState.axis === 'x') candidateVector = Vector3.Right()
          else if (transformState.axis === 'y') candidateVector = Vector3.Up()
          else if (transformState.axis === 'z') candidateVector = Vector3.Forward()
          var candidateEndWorld = meshCenter.add(candidateVector)
          var projectedCandidate = Vector3.Project(
            candidateEndWorld,
            Matrix.Identity(),
            scene.getTransformMatrix(),
            camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
          )
          var candidateScreenDir = new Vector2(projectedCandidate.x, projectedCandidate.y)
            .subtract(centerScreen)
            .normalize()
          var offset = currentScreenPos.subtract(transformState.baseScreenPos)
          var scalar = Vector2.Dot(offset, candidateScreenDir)
          var factor = 0.01
          transformState.amount = scalar * factor
          updateTransform()
        } else {
          // Free translation: use unproject to compute world delta.
          var meshCenter = selectedMesh.getBoundingInfo().boundingSphere.center
          var projectedCenter = Vector3.Project(
            meshCenter,
            Matrix.Identity(),
            scene.getTransformMatrix(),
            camera.viewport.toGlobal(engine.getRenderWidth(), engine.getRenderHeight()),
          )
          var depth = projectedCenter.z
          var viewMatrix = camera.getViewMatrix()
          var projectionMatrix = camera.getProjectionMatrix()
          var startWorld = Vector3.Unproject(
            new Vector3(transformState.baseScreenPos.x, transformState.baseScreenPos.y, depth),
            engine.getRenderWidth(),
            engine.getRenderHeight(),
            Matrix.Identity(),
            viewMatrix,
            projectionMatrix,
          )
          var currentWorld = Vector3.Unproject(
            new Vector3(currentScreenPos.x, currentScreenPos.y, depth),
            engine.getRenderWidth(),
            engine.getRenderHeight(),
            Matrix.Identity(),
            viewMatrix,
            projectionMatrix,
          )
          transformState.mouseTranslation = currentWorld.subtract(startWorld)
          updateTransform()
        }
      }
    }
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

  const perspectiveNear = camera.minZ
  // as Blender's, an orthographic view clips as far before the eye as half its reach beyond
  const setMode = (mode) => {
    camera.mode = mode
    camera.minZ = mode === Camera.ORTHOGRAPHIC_CAMERA ? -camera.maxZ / 2 : perspectiveNear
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
  scene.onBeforeRenderObservable.add(() => (camera.panningSensibility = canvasEl.clientHeight / (2 * halfHeight())))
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
