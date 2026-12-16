<template>
  <q-select
    filled
    :model-value="s.project?.id ?? null"
    :options="options"
    emit-value
    map-options
    label="Project"
    style="width: 250px"
    data-project-select
    @update:model-value="(id) => openProject(id).catch(() => {})"
  >
    <template #after>
      <q-btn flat round dense icon="mdi-folder-multiple-outline" data-open-projects @click="Object.assign(ui, { dialog: true, tab: 'projects' })">
        <q-tooltip>Projects: new, rename, duplicate, delete</q-tooltip>
      </q-btn>
    </template>
  </q-select>
</template>

<script setup>
import { computed } from "vue"
import { status as s, ui, openProject } from "src/stores/scenes"

const options = computed(() => s.value.projects.map((p) => ({ label: p.name, value: p.id })))
</script>
