<template>
  <q-dialog v-model="ui.examples">
    <q-card class="start" data-start>
      <q-card-section class="row items-center q-pb-sm">
        <div class="text-h6 col">Start from an example</div>
        <q-btn v-close-popup flat round dense aria-label="Close"><X :size="18" /></q-btn>
      </q-card-section>
      <q-card-section class="q-pt-none">
        <ExamplesGallery @pick="pick" />
      </q-card-section>
      <q-card-section v-if="recent.length" class="q-pt-none">
        <div class="text-subtitle2 q-mb-xs">Recent projects</div>
        <div class="row q-gutter-xs">
          <q-btn v-for="p in recent" :key="p.id" v-close-popup outline dense no-caps :label="p.name" @click="act(() => openProject(p.id))" />
        </div>
      </q-card-section>
      <q-card-section class="row items-center q-pt-none text-caption">
        <div class="col">Or drop a scene file anywhere in the editor.</div>
        <q-checkbox v-model="atStart" dense label="Show at start" />
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, ref, watch } from "vue"
import { X } from "lucide-vue-next"
import { status as s, storage, ui, newScene, openProject } from "src/stores/scenes"
import ExamplesGallery from "./ExamplesGallery.vue"

const recent = computed(() => [...s.value.projects].sort((a, b) => (b.saved ?? 0) - (a.saved ?? 0)).slice(0, 6))
const atStart = ref(storage.prefs.get("examplesAtStart") ?? true)
watch(atStart, (on) => storage.prefs.set("examplesAtStart", on))
const act = (action) => action().catch(() => {})
function pick(key) {
  ui.examples = false
  act(() => newScene(key))
}
</script>

<style scoped>
.start {
  width: 640px;
  max-width: calc(100vw - 16px);
}
</style>
