<template>
  <q-list dense class="file-menu" data-file-menu>
    <q-item v-close-popup clickable @click="act(() => newScene())">
      <q-item-section avatar><FilePlus :size="16" /></q-item-section>
      <q-item-section>New</q-item-section>
    </q-item>
    <q-item v-if="narrow" v-close-popup clickable data-new-from-example @click="ui.examples = true">
      <q-item-section avatar><LayoutGrid :size="16" /></q-item-section>
      <q-item-section>New from Example…</q-item-section>
    </q-item>
    <q-item v-else clickable data-new-from-example>
      <q-item-section avatar><LayoutGrid :size="16" /></q-item-section>
      <q-item-section>New from Example</q-item-section>
      <q-item-section side><ChevronRight :size="16" /></q-item-section>
      <q-menu anchor="top end" self="top start" :fit="false">
        <ExamplesGallery v-close-popup dense @pick="(key) => act(() => newScene(key))" />
      </q-menu>
    </q-item>
    <q-item v-close-popup clickable @click="picker.click()">
      <q-item-section avatar><FolderOpen :size="16" /></q-item-section>
      <q-item-section>Open File…</q-item-section>
    </q-item>
    <q-item clickable :disable="!s.projects.length">
      <q-item-section avatar><History :size="16" /></q-item-section>
      <q-item-section>Open Project</q-item-section>
      <q-item-section side><ChevronRight :size="16" /></q-item-section>
      <q-menu anchor="top end" self="top start">
        <q-list dense style="min-width: 200px">
          <q-item v-for="p in recent" :key="p.id" v-close-popup clickable :active="p.id === s.project?.id" @click="act(() => openProject(p.id))">
            <q-item-section>{{ p.name }}</q-item-section>
            <q-item-section side class="text-caption">{{ when(p.saved) }}</q-item-section>
          </q-item>
        </q-list>
      </q-menu>
    </q-item>
    <q-separator />
    <q-item v-close-popup clickable :disable="s.readOnly" @click="act(saveProject)">
      <q-item-section avatar><Save :size="16" /></q-item-section>
      <q-item-section>Save</q-item-section>
      <q-item-section side class="text-caption">Ctrl S</q-item-section>
    </q-item>
    <q-item v-close-popup clickable @click="ui.saveAs = true">
      <q-item-section avatar><SaveAll :size="16" /></q-item-section>
      <q-item-section>Save As…</q-item-section>
      <q-item-section side class="text-caption">Shift Ctrl S</q-item-section>
    </q-item>
    <q-item v-close-popup clickable :disable="s.untitled || s.save !== 'unsaved'" @click="act(revertProject)">
      <q-item-section avatar><RotateCcw :size="16" /></q-item-section>
      <q-item-section>Revert</q-item-section>
    </q-item>
    <q-item v-close-popup clickable data-export @click="ui.exporting = true">
      <q-item-section avatar><Code :size="16" /></q-item-section>
      <q-item-section>Export Code…</q-item-section>
    </q-item>
    <q-separator />
    <q-item v-close-popup clickable @click="show('projects')">
      <q-item-section avatar><Files :size="16" /></q-item-section>
      <q-item-section>Projects…</q-item-section>
    </q-item>
    <q-item v-close-popup clickable @click="show('storage')">
      <q-item-section avatar><Database :size="16" /></q-item-section>
      <q-item-section>Storage…</q-item-section>
    </q-item>
    <slot />
    <input ref="picker" type="file" accept=".json,application/json" hidden @change="openFile" />
  </q-list>
</template>

<script setup>
import { computed, ref } from "vue"
import { useMediaQuery } from "@vueuse/core"
import { FilePlus, LayoutGrid, FolderOpen, History, Save, SaveAll, RotateCcw, Files, Database, ChevronRight, Code } from "lucide-vue-next"
import { status as s, ui, newScene, openProject, saveProject, revertProject, sceneOf } from "src/stores/scenes"
import ExamplesGallery from "./ExamplesGallery.vue"
import { when } from "./when.js"

// a submenu has no room on a narrow screen: the gallery opens as a dialog
const narrow = useMediaQuery("(max-width: 900px)")
const picker = ref(null)
const recent = computed(() => [...s.value.projects].sort((a, b) => (b.saved ?? 0) - (a.saved ?? 0)).slice(0, 10))
const show = (tab) => Object.assign(ui, { dialog: true, tab })
const act = (action) => action().catch(() => {})

async function openFile(e) {
  const file = e.target.files?.[0]
  e.target.value = ""
  const scene = file && (await sceneOf(file))
  if (scene) await act(() => newScene(scene, file.name.replace(/(\.project)?\.json$/i, "")))
}
</script>

<style scoped>
.file-menu {
  min-width: 240px;
}
.file-menu :deep(.q-item__section--avatar) {
  min-width: 28px;
}
</style>
