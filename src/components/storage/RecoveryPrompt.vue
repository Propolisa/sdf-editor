<template>
  <q-dialog :model-value="!!s.recovery" persistent>
    <q-card style="width: 420px" data-recovery-prompt>
      <q-card-section>
        <div class="text-h6">Pick up where you left off?</div>
        <img v-if="s.recovery?.thumbnail" :src="s.recovery.thumbnail" class="q-mt-sm" style="width: 128px; border-radius: 4px" alt="" />
        <div class="text-body2 q-mt-sm">
          <template v-if="s.untitled">An untitled scene from {{ ago(s.recovery?.time) }} was never saved.</template>
          <template v-else>Unsaved work on "{{ s.project?.name }}" from {{ ago(s.recovery?.time) }} is newer than the saved project.</template>
        </div>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn flat no-caps :label="s.untitled ? 'Discard' : 'Open last save'" @click="act(storage.discardRecovery)" />
        <q-btn unelevated no-caps color="primary" label="Restore" @click="act(restoreRecovery)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { status as s, storage, restoreRecovery } from "src/stores/scenes"
import { ago } from "./when.js"

const act = (action) => action().catch(() => {})
</script>
