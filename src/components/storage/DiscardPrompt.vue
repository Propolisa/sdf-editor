<template>
  <q-dialog :model-value="!!ui.discard" @update:model-value="(open) => open || answer(false)">
    <q-card class="discard" data-discard-prompt>
      <q-card-section>
        <div class="text-h6">Discard the untitled scene?</div>
        <div class="text-body2 q-mt-sm">Its edits were never saved. Save it first to keep them.</div>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn flat no-caps label="Cancel" @click="answer(false)" />
        <q-btn flat no-caps color="negative" label="Discard" @click="answer(true)" />
        <q-btn unelevated no-caps color="primary" label="Save…" @click="save" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ui } from "src/stores/scenes"

function answer(go) {
  ui.discard?.resolve(go)
  ui.discard = null
}
function save() {
  answer(false)
  ui.saveAs = true
}
</script>

<style scoped>
.discard {
  width: 400px;
  max-width: calc(100vw - 16px);
}
</style>
