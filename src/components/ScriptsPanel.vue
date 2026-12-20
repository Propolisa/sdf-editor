<script setup>
// The scene's scripts in the Properties editor's Scene tab: whether they run, run them again after an edit, revoke the
// answer or ask again, and each script's source to read, edit, add or remove. A script edited here runs without asking.
import { computed, inject, ref } from "vue"
import { session } from "src/lib/scripts/session.js"

const scene = inject("sdf_scene")
const scripts = computed(() => scene.value?.scripts ?? [])
const STATES = { run: "Running", skip: "Not run: you chose Don't run", null: "Not run" }
const status = computed(() => (session.answer === "run" && !session.running ? "Stopped" : STATES[session.answer]))
const size = (source) => `${(new Blob([source]).size / 1024).toFixed(1)} KB`

const editing = ref(null)
const NEW_SOURCE = "export default (ctx) => {\n  ctx.on('beforeFrame', (dt) => {})\n}\n"
const edit = (index) => (editing.value = { index, name: scripts.value[index]?.name ?? `Script ${index + 1}`, source: scripts.value[index]?.source ?? NEW_SOURCE })
function save() {
  const { index, name, source } = editing.value
  session.actions?.save(index, { ...scripts.value[index], name, source })
  editing.value = null
}
</script>

<template>
  <div class="scripts-panel" data-scripts-panel>
    <template v-if="scripts.length">
      <div class="status">{{ status }}</div>
      <div v-for="(s, i) in scripts" :key="i" class="script">
        <span class="ellipsis name">{{ s.name }}</span>
        <span class="size">{{ size(s.source) }}</span>
        <q-btn dense flat round size="sm" icon="mdi-pencil" @click="edit(i)"><q-tooltip>Read or edit its source</q-tooltip></q-btn>
        <q-btn dense flat round size="sm" icon="mdi-delete-outline" @click="session.actions?.remove(i)"><q-tooltip>Remove it from the scene</q-tooltip></q-btn>
      </div>
      <div class="buttons">
        <q-btn v-if="session.answer === 'run'" dense flat no-caps size="sm" label="Reload" @click="session.actions?.reload()" />
        <q-btn v-if="session.answer === 'run'" dense flat no-caps size="sm" label="Revoke" @click="session.actions?.revoke()" />
        <q-btn v-else dense flat no-caps size="sm" label="Ask again" @click="session.actions?.ask()" />
      </div>
    </template>
    <div v-else class="status">This scene has no scripts.</div>
    <q-btn dense flat no-caps size="sm" icon="mdi-plus" label="Add Script" @click="edit(scripts.length)" />

    <q-dialog :model-value="!!editing" @update:model-value="(open) => open || (editing = null)">
      <q-card v-if="editing" dark class="script-editor">
        <q-card-section class="q-pb-none">
          <q-input v-model="editing.name" dense dark label="Name" />
        </q-card-section>
        <q-card-section>
          <textarea v-model="editing.source" class="source" wrap="off" spellcheck="false" data-script-source />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat no-caps label="Cancel" @click="editing = null" />
          <q-btn unelevated no-caps color="primary" label="Save and run" @click="save" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<style scoped>
.scripts-panel {
  display: grid;
  gap: 4px;
  padding: 4px 8px;
}
.script {
  display: flex;
  align-items: center;
  gap: 6px;
}
.name {
  flex: 1;
}
.size,
.status {
  color: #999;
  font-size: 12px;
}
.buttons {
  display: flex;
  gap: 4px;
}
.script-editor {
  width: 760px;
  max-width: calc(100vw - 16px);
}
.source {
  width: 100%;
  height: 60vh;
  resize: vertical;
  background: #1e1e1e;
  color: #ddd;
  border: 1px solid #444;
  font: 12px/1.45 ui-monospace, Consolas, monospace;
  tab-size: 2;
}
</style>
