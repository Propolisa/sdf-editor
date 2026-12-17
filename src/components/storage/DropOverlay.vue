<template>
  <Teleport to="body">
  <div v-if="dragging || refused" class="drop" data-drop-overlay>
    <div class="card" :class="{ refused }">
      <component :is="refused ? FileX : FileUp" :size="40" />
      <div class="text-h6 q-mt-sm">{{ refused ? `${refused} is not a scene or a model` : "Drop to open" }}</div>
      <div class="text-body2 q-mt-xs">A scene JSON or project.json opens as an untitled scene. A .glb or .gltf model joins this scene or opens as a new one.</div>
    </div>
  </div>
  </Teleport>
  <q-dialog :model-value="!!model" dark @update:model-value="(v) => v || (model = null)">
    <q-card dark class="q-pa-sm" data-model-drop>
      <q-card-section class="text-subtitle1">{{ model?.name }}</q-card-section>
      <q-card-section class="q-pt-none">Add this model to the scene, or open it as a new scene?</q-card-section>
      <q-card-actions align="between">
        <q-checkbox v-model="remember" dense dark label="Remember my choice" />
        <div>
          <q-btn flat no-caps label="New scene" @click="choose('new')" />
          <q-btn flat no-caps color="primary" label="Add to scene" @click="choose('add')" />
        </div>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue"
import { FileUp, FileX } from "lucide-vue-next"
import { newScene, sceneOf, isModel, openModel, storage } from "src/stores/scenes"

const dragging = ref(false)
const refused = ref("")
// dragenter and dragleave fire for every element crossed, so count them
let depth = 0
const hasFiles = (e) => [...(e.dataTransfer?.types ?? [])].includes("Files")

function enter(e) {
  if (!hasFiles(e)) return
  depth++
  dragging.value = true
}
function leave(e) {
  if (!hasFiles(e)) return
  depth = Math.max(0, depth - 1)
  dragging.value = depth > 0
}
function over(e) {
  if (hasFiles(e)) e.preventDefault()
}
async function drop(e) {
  if (!hasFiles(e)) return
  e.preventDefault()
  depth = 0
  dragging.value = false
  const file = e.dataTransfer.files[0]
  if (file && isModel(file)) return modelDropped(file)
  const scene = file && (await sceneOf(file))
  if (scene) return newScene(scene, file.name.replace(/(\.project)?\.json$/i, ""))
  refused.value = file?.name ?? "That"
  setTimeout(() => (refused.value = ""), 2500)
}

// where a dropped model goes: as remembered (Interface settings), else asked
const model = ref(null)
const remember = ref(false)
function modelDropped(file) {
  const how = storage.prefs.get("droppedModel", "ask")
  if (how !== "ask") return openModel(file, how)
  remember.value = false
  model.value = file
}
function choose(how) {
  if (remember.value) storage.prefs.set("droppedModel", how)
  openModel(model.value, how)
  model.value = null
}

const events = { dragenter: enter, dragleave: leave, dragover: over, drop }
onMounted(() => Object.entries(events).forEach(([k, f]) => addEventListener(k, f)))
onBeforeUnmount(() => Object.entries(events).forEach(([k, f]) => removeEventListener(k, f)))
</script>

<style scoped>
.drop {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(10, 14, 20, 0.6);
  backdrop-filter: blur(2px);
  pointer-events: none;
}
.card {
  display: grid;
  justify-items: center;
  max-width: 420px;
  padding: 32px 40px;
  border: 2px dashed var(--q-primary);
  border-radius: 16px;
  background: #22252b;
  color: #e8eaed;
  text-align: center;
}
.card.refused {
  border-color: var(--q-warning);
}
</style>
