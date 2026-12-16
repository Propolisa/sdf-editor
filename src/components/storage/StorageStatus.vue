<template>
  <div class="storage-status row items-center no-wrap cursor-pointer q-px-sm" data-storage-status>
    <q-icon :name="backend.icon" size="16px" />
    <span class="q-ml-xs ellipsis project-name">{{ s.project?.name ?? "No project" }}</span>
    <span class="save-dot q-ml-sm" :class="`save-${s.save}`" />
    <span class="q-ml-xs text-caption">{{ s.readOnly ? "Read only" : SAVE[s.save] }}</span>
    <template v-if="sync">
      <q-icon class="q-ml-sm" :name="sync.icon" :color="sync.color" size="16px" :class="{ spin: sync.spin }" />
      <span class="q-ml-xs text-caption">{{ syncText }}</span>
    </template>
    <q-tooltip>{{ backend.label }}{{ s.folder ? ` "${s.folder.name}"` : "" }}: click for details</q-tooltip>

    <q-menu anchor="bottom right" self="top right" :offset="[0, 4]">
      <q-card style="width: 380px" data-storage-details>
        <q-card-section class="q-pb-sm">
          <div class="text-subtitle2">{{ s.project?.name ?? "No project open" }}</div>
          <div class="text-caption text-grey-7">{{ keptIn }}</div>
        </q-card-section>
        <q-card-section class="q-py-none text-body2">
          <div v-if="s.readOnly" class="text-warning">Open in another tab: changes here are not kept.</div>
          <div>{{ saveLine }}</div>
          <div v-if="s.folder">{{ syncLine }}</div>
          <div v-if="s.warning" class="text-warning q-mt-xs">{{ s.warning }}</div>
          <div v-if="s.error" class="text-negative q-mt-xs">{{ s.error }}</div>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn v-if="s.sync === 'needs-permission'" flat dense color="warning" icon="mdi-folder-key-outline" label="Allow folder" @click="act(storage.allowFolder)" />
          <q-btn v-if="s.folder && s.sync !== 'needs-permission'" flat dense icon="mdi-sync" label="Sync now" @click="act(storage.syncNow)" />
          <q-btn flat dense icon="mdi-content-save-outline" label="Save" :disable="s.save === 'saved' || s.readOnly" @click="act(saveProject)">
            <q-tooltip>Ctrl+S</q-tooltip>
          </q-btn>
          <q-btn v-close-popup flat dense icon="mdi-folder-multiple-outline" label="Projects" @click="show('projects')" />
          <q-btn v-close-popup flat dense icon="mdi-database-cog-outline" label="Storage" @click="show('storage')" />
        </q-card-actions>
      </q-card>
    </q-menu>
  </div>
  <ProjectsDialog />
  <RecoveryPrompt />
</template>

<script setup>
import { computed } from "vue"
import { status as s, storage, ui, saveProject } from "src/stores/scenes"
import { when, SYNC, SAVE, BACKENDS } from "./when.js"
import ProjectsDialog from "./ProjectsDialog.vue"
import RecoveryPrompt from "./RecoveryPrompt.vue"

const backend = computed(() => BACKENDS[s.value.backend])
const sync = computed(() => SYNC[s.value.sync] ?? null)
const syncText = computed(() => (s.value.sync === "conflict" ? `${s.value.conflicts.length} conflict${s.value.conflicts.length === 1 ? "" : "s"}` : sync.value?.text))
const keptIn = computed(() => {
  const { backend: kind, folder } = s.value
  if (kind === "folder") return `In this browser's storage, synced with the folder "${folder.name}"`
  if (kind === "memory") return "In memory only: lost when the tab closes"
  return "In this browser's storage"
})
const saveLine = computed(() => {
  const { save, savedAt, keptAt } = s.value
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
.project-name {
  max-width: 180px;
}
.save-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #21ba45;
}
.save-unsaved {
  background: #f2c037;
}
.save-saving {
  background: #1976d2;
}
.save-error {
  background: #c10015;
}
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
