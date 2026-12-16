<template>
  <q-dialog v-model="ui.dialog">
    <q-card style="width: 560px; max-width: 95vw" data-projects-dialog>
      <q-tabs v-model="ui.tab" dense align="left" class="text-grey-8" active-color="primary" indicator-color="primary">
        <q-tab name="projects" icon="mdi-folder-multiple-outline" label="Projects" />
        <q-tab name="storage" icon="mdi-database-cog-outline" label="Storage" />
      </q-tabs>
      <q-separator />

      <q-tab-panels v-model="ui.tab" animated>
        <q-tab-panel name="projects">
          <div class="row q-col-gutter-sm items-end">
            <q-input v-model="draft.name" class="col" dense outlined label="New project" @keyup.enter="create" />
            <q-select v-model="draft.template" class="col-4" dense outlined label="Starts from" :options="templates" emit-value map-options />
            <div><q-btn unelevated color="primary" icon="mdi-plus" label="New" :disable="!draft.name.trim()" @click="create" /></div>
          </div>

          <q-list separator class="q-mt-md project-list">
            <q-item v-for="p in s.projects" :key="p.id" clickable :active="p.id === s.project?.id" @click="open(p.id)">
              <q-item-section>
                <q-item-label>{{ p.name }}</q-item-label>
                <q-item-label caption>Saved {{ when(p.saved) }}</q-item-label>
              </q-item-section>
              <q-item-section side>
                <div class="row no-wrap">
                  <q-btn flat dense round size="sm" icon="mdi-pencil-outline" @click.stop>
                    <q-tooltip>Rename</q-tooltip>
                    <q-popup-edit v-slot="scope" :model-value="p.name" auto-save @save="(name) => act(() => storage.rename(p.id, name))">
                      <q-input v-model="scope.value" dense autofocus label="Name" @keyup.enter="scope.set" />
                    </q-popup-edit>
                  </q-btn>
                  <q-btn flat dense round size="sm" icon="mdi-content-copy" @click.stop="act(() => storage.duplicate(p.id))"><q-tooltip>Duplicate</q-tooltip></q-btn>
                  <q-btn flat dense round size="sm" icon="mdi-delete-outline" @click.stop="doomed = p"><q-tooltip>Delete</q-tooltip></q-btn>
                </div>
              </q-item-section>
            </q-item>
          </q-list>
        </q-tab-panel>

        <q-tab-panel name="storage">
          <div class="text-subtitle2">Where projects are kept</div>
          <q-option-group :model-value="s.backend === 'folder' ? 'folder' : 'browser'" :options="places" @update:model-value="choose" />
          <div v-if="!s.folderSupported" class="text-caption text-grey-7 q-ml-lg">This browser cannot link folders: use Chrome or Edge.</div>
          <div v-if="s.warning" class="text-caption text-warning q-mt-sm">{{ s.warning }}</div>

          <q-card v-if="s.folder" flat bordered class="q-mt-md">
            <q-card-section class="row items-center no-wrap">
              <q-icon name="mdi-folder-outline" size="24px" />
              <div class="q-ml-sm col">
                <div class="text-body2">"{{ s.folder.name }}"</div>
                <div class="text-caption text-grey-7">{{ SYNC[s.sync]?.text ?? s.sync }}, last synced {{ when(s.syncedAt) }}</div>
              </div>
            </q-card-section>
            <q-card-section v-if="s.sync === 'needs-permission'" class="q-pt-none">
              <q-banner dense class="bg-orange-1">
                The browser asks again before this page may use "{{ s.folder.name }}". Work goes on in browser storage meanwhile.
                <template #action><q-btn unelevated color="warning" icon="mdi-folder-key-outline" label="Allow folder" @click="act(storage.allowFolder)" /></template>
              </q-banner>
            </q-card-section>
            <q-card-section v-if="s.conflicts.length" class="q-pt-none">
              <div class="text-body2 text-warning">Changed both here and in the folder:</div>
              <div v-for="c in s.conflicts" :key="c.id" class="row items-center q-mt-xs">
                <div class="col">{{ c.name }}</div>
                <q-btn flat dense size="sm" label="Keep browser's" @click="act(() => storage.resolve(c.id, 'browser'))" />
                <q-btn flat dense size="sm" label="Keep folder's" @click="act(() => storage.resolve(c.id, 'folder'))" />
                <q-btn flat dense size="sm" label="Keep both" @click="act(() => storage.resolve(c.id, 'both'))" />
              </div>
            </q-card-section>
            <q-card-actions>
              <q-btn flat dense icon="mdi-sync" label="Sync now" :disable="s.sync === 'needs-permission'" @click="act(storage.syncNow)" />
              <q-btn flat dense icon="mdi-folder-swap-outline" label="Link another folder" @click="act(storage.linkFolder)" />
              <q-btn flat dense icon="mdi-link-variant-off" label="Unlink" @click="act(storage.unlinkFolder)" />
            </q-card-actions>
          </q-card>
          <div v-if="s.error" class="text-caption text-negative q-mt-sm">{{ s.error }}</div>

          <q-separator class="q-my-md" />
          <div class="row items-center">
            <div class="col text-caption text-grey-7">Clears this app's projects and settings in this browser. Other apps on this site are not touched.</div>
            <q-btn outline color="negative" icon="mdi-delete-sweep-outline" label="Reset this app's data" @click="resetting = true" />
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </q-card>
  </q-dialog>

  <q-dialog :model-value="!!doomed" @update:model-value="doomed = null">
    <q-card style="width: 380px">
      <q-card-section class="text-body1">Delete "{{ doomed?.name }}"?</q-card-section>
      <q-card-section class="q-pt-none text-body2">
        It is removed from this browser{{ s.folder ? ` and, at the next sync, from "${s.folder.name}"` : "" }}.
      </q-card-section>
      <q-card-actions align="right">
        <q-btn v-close-popup flat label="Cancel" />
        <q-btn v-close-popup unelevated color="negative" label="Delete" @click="act(() => removeProject(doomed.id))" />
      </q-card-actions>
    </q-card>
  </q-dialog>

  <q-dialog v-model="resetting">
    <q-card style="width: 460px" data-reset-confirm>
      <q-card-section class="text-h6">Reset SDF Editor's data?</q-card-section>
      <q-card-section class="q-pt-none text-body2">
        This clears, in this browser only:
        <ul class="q-my-sm">
          <li v-for="line in storage.resetScope()" :key="line">{{ line }}</li>
        </ul>
        <span v-if="s.folder">The folder "{{ s.folder.name }}" on disk keeps its files. </span>
        Other apps on this site keep their data. The page then starts again.
      </q-card-section>
      <q-card-actions align="right">
        <q-btn v-close-popup flat label="Cancel" />
        <q-btn unelevated color="negative" label="Reset" @click="act(resetApp)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { reactive, ref } from "vue"
import { status as s, storage, ui, TEMPLATES, newProject, openProject, removeProject, resetApp } from "src/stores/scenes"
import { when, SYNC, BACKENDS } from "./when.js"

const templates = Object.keys(TEMPLATES).map((name) => ({ label: name, value: name }))
const draft = reactive({ name: "", template: "DEFAULT" })
const doomed = ref(null)
const resetting = ref(false)
const act = (action) => action().catch(() => {})

const places = [
  { label: `${BACKENDS.browser.label}: kept in this browser, offline`, value: "browser" },
  { label: `${BACKENDS.folder.label}: synced with a folder you pick`, value: "folder", disable: !s.value.folderSupported },
]
const choose = (place) => act(place === "folder" ? storage.linkFolder : storage.unlinkFolder)

const create = () => {
  const name = draft.name.trim()
  if (!name) return
  draft.name = ""
  ui.dialog = false
  act(() => newProject(name, draft.template))
}
const open = (id) => {
  ui.dialog = false
  if (id !== s.value.project?.id) act(() => openProject(id))
}
</script>

<style scoped>
.project-list {
  max-height: 50vh;
  overflow: auto;
}
</style>
