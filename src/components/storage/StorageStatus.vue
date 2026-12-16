<template>
  <div class="storage-status row items-center no-wrap cursor-pointer q-px-sm" data-storage-status @click="details = compact">
    <component :is="backend.icon" :size="15" :color="s.persistent ? undefined : 'var(--q-warning)'" />
    <span class="q-ml-xs ellipsis project-name" :class="{ compact }">{{ s.project?.name ?? (s.untitled ? "Untitled" : "No project") }}</span>
    <span class="save-dot q-ml-sm" :class="`save-${s.untitled && s.save === 'saved' ? 'new' : s.save}`" />
    <span v-if="!compact" class="q-ml-xs text-caption">{{ saveText }}</span>
    <template v-if="sync">
      <component :is="sync.icon" class="q-ml-sm" :size="15" :color="sync.color" :class="{ spin: sync.spin }" />
      <span v-if="!compact" class="q-ml-xs text-caption">{{ syncText }}</span>
    </template>
    <q-tooltip v-if="!compact">{{ backend.label }}{{ s.folder ? ` "${s.folder.name}"` : "" }}: click for details</q-tooltip>

    <q-menu v-if="!compact" anchor="bottom right" self="top right" :offset="[0, 4]">
      <StorageDetails />
    </q-menu>
  </div>
  <q-dialog v-if="compact" v-model="details" position="bottom">
    <StorageDetails />
  </q-dialog>
  <ProjectsDialog />
  <SaveAsDialog />
  <DiscardPrompt />
  <StartDialog />
  <DropOverlay />
  <RecoveryPrompt />
</template>

<script setup>
import { computed, ref } from "vue"
import { status as s } from "src/stores/scenes"
import { SYNC, SAVE, BACKENDS } from "./when.js"
import StorageDetails from "./StorageDetails.vue"
import ProjectsDialog from "./ProjectsDialog.vue"
import RecoveryPrompt from "./RecoveryPrompt.vue"
import SaveAsDialog from "./SaveAsDialog.vue"
import DiscardPrompt from "./DiscardPrompt.vue"
import StartDialog from "./StartDialog.vue"
import DropOverlay from "./DropOverlay.vue"

// compact (a narrow top bar): the name kept short, the save and sync states as their dot and icon only, details in a sheet
defineProps({ compact: Boolean })
const details = ref(false)
const saveText = computed(() => (s.value.readOnly ? "Read only" : s.value.untitled && s.value.save === "saved" ? "New" : SAVE[s.value.save]))
const backend = computed(() => BACKENDS[s.value.backend])
// the sync state shows only with a linked folder
const sync = computed(() => (s.value.folder ? (SYNC[s.value.sync] ?? null) : null))
const syncText = computed(() => (s.value.sync === "conflict" ? `${s.value.conflicts.length} conflict${s.value.conflicts.length === 1 ? "" : "s"}` : sync.value?.text))
</script>

<style scoped>
.project-name {
  max-width: 180px;
}
.project-name.compact {
  max-width: 120px;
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
.save-new {
  background: none;
  box-shadow: inset 0 0 0 1.5px #9aa0a6;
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
