<template>
  <q-card class="storage-details" data-storage-details>
    <q-card-section class="q-pb-sm">
      <div class="text-subtitle2">{{ s.project?.name ?? (s.untitled ? "Untitled" : "No project open") }}</div>
      <div class="text-caption dim">{{ keptIn }}</div>
    </q-card-section>
    <q-card-section class="q-py-none text-body2">
      <div v-if="s.readOnly" class="text-warning">Open in another tab: changes here are not kept.</div>
      <div>{{ saveLine }}</div>
      <div v-if="s.folder">{{ syncLine }}</div>
      <div v-if="s.warning" class="text-warning q-mt-xs">{{ s.warning }}</div>
      <div v-if="s.error" class="text-negative q-mt-xs">{{ s.error }}</div>
    </q-card-section>
    <q-card-actions align="right">
      <q-btn v-if="s.sync === 'needs-permission'" flat dense no-caps color="warning" label="Allow folder" @click="act(storage.allowFolder)" />
      <q-btn v-if="s.folder && s.sync !== 'needs-permission'" flat dense no-caps label="Sync now" @click="act(storage.syncNow)" />
      <q-btn flat dense no-caps label="Save" :disable="(s.save === 'saved' && !s.untitled) || s.readOnly" @click="act(saveProject)">
        <q-tooltip>Ctrl+S</q-tooltip>
      </q-btn>
      <q-btn v-close-popup flat dense no-caps label="Projects" @click="show('projects')" />
      <q-btn v-close-popup flat dense no-caps label="Storage" @click="show('storage')" />
    </q-card-actions>
  </q-card>
</template>

<script setup>
// What the status bar's indicator says in full: where the project is kept, its save and sync, and what to do next
import { computed } from "vue"
import { status as s, storage, ui, saveProject } from "src/stores/scenes"
import { when, SYNC } from "./when.js"

const keptIn = computed(() => {
  const { backend: kind, folder, untitled } = s.value
  if (untitled) return "Not saved yet: edits are kept for recovery until Save asks where"
  if (kind === "folder") return `In this browser's storage, synced with the folder "${folder.name}"`
  if (kind === "memory") return "In memory only: lost when the tab closes"
  return "In this browser's storage"
})
const saveLine = computed(() => {
  const { save, savedAt, keptAt } = s.value
  if (s.value.untitled) return keptAt ? `Recovery kept at ${when(keptAt)}` : "No edits yet"
  if (save === "unsaved") return keptAt ? `Unsaved edits, kept for recovery at ${when(keptAt)}` : "Unsaved edits"
  if (save === "saving") return "Saving"
  if (save === "error") return "The last save failed"
  return `Saved at ${when(savedAt)}`
})
const syncLine = computed(() => {
  const { sync: kind, syncedAt, folder } = s.value
  if (kind === "needs-permission") return `The browser asks again before using "${folder.name}"`
  if (kind === "conflict") return "Changed in both places: Storage shows the choices"
  return `${SYNC[kind]?.text ?? kind}, last at ${when(syncedAt)}`
})
const show = (tab) => Object.assign(ui, { dialog: true, tab })
const act = (action) => action().catch(() => {})
</script>

<style scoped>
.dim {
  opacity: 0.7;
}
.warn {
  border: 1px solid var(--q-warning);
  border-radius: 6px;
  background: rgba(242, 192, 55, 0.1);
}
.storage-details {
  width: 380px;
  max-width: calc(100vw - 16px);
}
</style>
