<script setup>
// Asks before a scene's scripts run: each script's name, size and source, with Run and Don't run (src/lib/scripts).
import { asking } from "src/lib/scripts/consent.js"

const size = (source) => `${(new Blob([source]).size / 1024).toFixed(1)} KB`
const answer = (run) => asking.request?.resolve(run)
</script>

<template>
  <q-dialog :model-value="!!asking.request" persistent>
    <q-card v-if="asking.request" dark class="consent" data-script-consent>
      <q-card-section>
        <div class="text-h6">Run this scene's scripts?</div>
        <div class="text-body2 q-mt-sm">Scripts are code. They can do anything this page can, so run them only if you trust where the scene came from.</div>
      </q-card-section>
      <q-list dark dense bordered separator class="q-mx-md">
        <q-expansion-item v-for="(s, i) in asking.request.scripts" :key="i" dense dark :label="s.name" :caption="size(s.source)">
          <pre class="source">{{ s.source }}</pre>
        </q-expansion-item>
      </q-list>
      <q-card-actions align="right">
        <q-btn flat no-caps label="Don't run" data-script-skip @click="answer(false)" />
        <q-btn unelevated no-caps color="primary" label="Run" data-script-run @click="answer(true)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<style scoped>
.consent {
  width: 560px;
  max-width: calc(100vw - 16px);
}
.source {
  margin: 0;
  padding: 8px;
  max-height: 40vh;
  overflow: auto;
  background: #1e1e1e;
  font: 12px/1.45 ui-monospace, Consolas, monospace;
  white-space: pre;
}
</style>
