<template>
  <div class="storage-status row items-center no-wrap cursor-pointer q-px-sm" data-storage-status @click="details = compact">
    <q-icon :name="backend.icon" size="16px" />
    <span class="q-ml-xs ellipsis project-name" :class="{ compact }">{{ s.project?.name ?? "No project" }}</span>
    <span class="save-dot q-ml-sm" :class="`save-${s.save}`" />
    <span v-if="!compact" class="q-ml-xs text-caption">{{ s.readOnly ? "Read only" : SAVE[s.save] }}</span>
    <template v-if="sync">
      <q-icon class="q-ml-sm" :name="sync.icon" :color="sync.color" size="16px" :class="{ spin: sync.spin }" />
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
  <RecoveryPrompt />
</template>

<script setup>
import { computed, ref } from "vue"
import { status as s } from "src/stores/scenes"
import { SYNC, SAVE, BACKENDS } from "./when.js"
import StorageDetails from "./StorageDetails.vue"
import ProjectsDialog from "./ProjectsDialog.vue"
import RecoveryPrompt from "./RecoveryPrompt.vue"

// compact (a narrow top bar): the name kept short, the save and sync states as their dot and icon only, details in a sheet
defineProps({ compact: Boolean })
const details = ref(false)
const backend = computed(() => BACKENDS[s.value.backend])
const sync = computed(() => SYNC[s.value.sync] ?? null)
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
