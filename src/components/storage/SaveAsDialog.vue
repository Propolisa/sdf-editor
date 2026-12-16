<template>
  <q-dialog v-model="ui.saveAs" @show="start">
    <q-card class="save-as" data-save-as>
      <q-card-section class="text-h6">Save {{ s.untitled ? "" : "a copy " }}as</q-card-section>
      <q-card-section class="q-pt-none">
        <q-input v-model="name" dense outlined autofocus label="Name" @keyup.enter="save" />
        <div class="places q-mt-md">
          <button v-for="p in places" :key="p.value" class="place" :class="{ on: place === p.value }" :disabled="p.disable" :data-place="p.value" @click="place = p.value">
            <component :is="p.icon" :size="22" />
            <span class="title">{{ p.label }}</span>
            <span class="caption">{{ p.caption }}</span>
          </button>
        </div>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn v-close-popup flat no-caps label="Cancel" />
        <q-btn unelevated no-caps color="primary" label="Save" :disable="!name.trim()" data-save-as-confirm @click="save" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, ref } from "vue"
import { Globe, FolderSync } from "lucide-vue-next"
import { status as s, ui, saveProjectAs } from "src/stores/scenes"

const name = ref("")
const place = ref("browser")
const start = () => {
  name.value = s.value.project ? `${s.value.project.name} copy` : ui.suggested
  place.value = s.value.folder ? "folder" : "browser"
}
const places = computed(() => [
  { value: "browser", icon: Globe, label: "Browser storage", caption: "In this browser, on this device", disable: !!s.value.folder },
  {
    value: "folder",
    icon: FolderSync,
    label: "Folder on disk",
    caption: s.value.folder ? `Synced with "${s.value.folder.name}"` : s.value.folderSupported ? "Pick a folder to keep projects in" : "Needs Chrome or Edge on a computer",
    disable: !s.value.folderSupported,
  },
])
async function save() {
  if (!name.value.trim()) return
  try {
    await saveProjectAs(name.value.trim(), place.value)
    ui.saveAs = false
  } catch {
    // the status shows why
  }
}
</script>

<style scoped>
.save-as {
  width: 440px;
  max-width: calc(100vw - 16px);
}
.places {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.place {
  display: grid;
  justify-items: start;
  gap: 2px;
  padding: 12px;
  border: 1px solid rgba(128, 128, 128, 0.35);
  border-radius: 8px;
  background: none;
  color: inherit;
  text-align: left;
  cursor: pointer;
  font: inherit;
}
.place.on {
  border-color: var(--q-primary);
  box-shadow: inset 0 0 0 1px var(--q-primary);
}
.place:disabled {
  opacity: 0.45;
  cursor: default;
}
.title {
  font-weight: 500;
  margin-top: 4px;
}
.caption {
  font-size: 12px;
  opacity: 0.7;
}
</style>
