<template>
  <q-dialog :model-value="!!node" @update:model-value="(open) => !open && $emit('close')">
    <q-card v-if="node" dark class="export-card">
      <q-card-section class="row items-center q-gutter-sm q-pb-sm">
        <div class="text-subtitle1">Export {{ title }}</div>
        <q-space />
        <q-btn flat round dense icon="mdi-close" v-close-popup />
      </q-card-section>
      <q-card-section class="q-pt-none export-options">
        <div v-for="choice in CHOICES" :key="choice.label" class="export-choice">
          <span>{{ choice.label }}</span>
          <q-btn-toggle v-model="choice.model.value" :options="options(choice.names)" spread dense dark no-caps unelevated toggle-color="primary" class="segmented" />
        </div>
        <div class="export-note">
          <span>{{ NOTES[form] }} {{ lines }} lines.</span>
          <q-toggle v-model="editorView" :disable="!editorCamera" dense dark size="sm" label="Editor's camera" />
        </div>
      </q-card-section>
      <q-card-section class="q-pt-none code-section">
        <div v-if="failure" class="text-negative">{{ failure }}</div>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <pre v-else class="export-code" v-html="highlighted" />
      </q-card-section>
      <q-card-actions align="right">
        <q-btn flat no-caps icon="mdi-open-in-new" :label="`Open ${PLATFORMS[platform]}`" :href="SITES[platform]" target="_blank" />
        <q-btn unelevated no-caps color="primary" icon="mdi-content-copy" label="Copy" :disable="!!failure" @click="copy" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, inject, ref } from 'vue'
import { copyToClipboard, useQuasar } from 'quasar'
import { exportScene, PLATFORMS, FORMS, VIEWS } from 'src/sdf/export.js'
import { editorCameraOf, exportTitle } from 'src/lib/export-code.js'
import { highlight } from 'src/lib/highlight-shader.js'

const props = defineProps({ node: { type: Object, default: null } })
defineEmits(['close'])
const $q = useQuasar()
const engine = inject('engine', null)
const SITES = { shadertoy: 'https://www.shadertoy.com/new', computetoys: 'https://compute.toys/new' }

const platform = ref('shadertoy')
const form = ref('colours')
const view = ref('shaded')
const editorView = ref(true)
const CHOICES = [
  { label: 'Platform', model: platform, names: PLATFORMS },
  { label: 'Form', model: form, names: FORMS },
  { label: 'View', model: view, names: VIEWS },
]
const NOTES = {
  inlined: 'Readable: library, nested scene, render; one grey material.',
  colours: 'Readable: library, nested scene with its colours, render.',
  specialised: "The editor's shader for this structure, its numbers in a constant array.",
  interpreter: "The editor's interpreter for any program of these ops, the program in a constant array.",
}
const options = (names) => Object.entries(names).map(([value, label]) => ({ value, label }))

const title = computed(() => exportTitle(props.node))
// the editor's camera frames the whole scene; a subtree exported as its own root is framed afresh
const editorCamera = computed(() => (props.node?.parent ? null : editorCameraOf(engine?.value)))
const made = computed(() => {
  try {
    const camera = editorView.value ? editorCamera.value : null
    return { code: exportScene(props.node.serialize(true), { platform: platform.value, form: form.value, view: view.value, camera, title: title.value, world: props.node.scene?.world }) }
  } catch (e) {
    return { failure: `This node cannot be exported: ${e.message}` }
  }
})
const code = computed(() => made.value.code)
const failure = computed(() => made.value.failure)
const lines = computed(() => code.value?.split('\n').length ?? 0)
const highlighted = computed(() => highlight(code.value ?? ''))

function copy() {
  copyToClipboard(code.value).then(() => $q.notify({ message: `Copied for ${PLATFORMS[platform.value]}` }))
}
</script>

<style scoped>
.export-card {
  width: min(960px, 94vw);
  max-width: 94vw;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
}
/* the code scrolls in what the options and actions leave, so Copy stays in sight */
.code-section {
  flex: 1;
  min-height: 0;
  display: flex;
}
.code-section > * {
  flex: 1;
}
.export-options {
  display: grid;
  gap: 8px;
}
.export-choice {
  display: grid;
  grid-template-columns: 72px 1fr;
  align-items: center;
  gap: 8px;
}
.export-choice > span,
.export-note {
  color: #aab;
}
.export-note {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}
.segmented {
  background: #2a2d33;
  border-radius: 4px;
}
.export-code :deep(.hl-comment) { color: #6a737d; }
.export-code :deep(.hl-directive) { color: #c586c0; }
.export-code :deep(.hl-number) { color: #b5cea8; }
.export-code :deep(.hl-keyword) { color: #c586c0; }
.export-code :deep(.hl-type) { color: #4ec9b0; }
.export-code :deep(.hl-call) { color: #dcdcaa; }
.export-code {
  max-height: 60vh;
  min-height: 0;
  overflow: auto;
  margin: 0;
  padding: 8px;
  font-size: 12px;
  background: #15171a;
  color: #d4d4d4;
  border-radius: 4px;
  white-space: pre;
}
@media (max-width: 600px) {
  .export-choice {
    grid-template-columns: 1fr;
    gap: 2px;
  }
  .segmented {
    flex-wrap: wrap;
  }
  .export-note {
    flex-wrap: wrap;
    gap: 4px;
  }
}
</style>
