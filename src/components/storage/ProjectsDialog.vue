<template>
  <q-dialog v-model="ui.dialog">
    <q-card style="width: 560px; max-width: 95vw" data-projects-dialog>
      <q-tabs v-model="ui.tab" dense align="left" active-color="primary" indicator-color="primary">
        <q-tab name="projects" no-caps label="Projects" />
        <q-tab name="snapshots" no-caps label="Snapshots" />
        <q-tab name="storage" no-caps label="Storage" />
      </q-tabs>
      <q-separator />

      <q-tab-panels v-model="ui.tab" animated>
        <q-tab-panel name="projects">
          <div class="text-subtitle2 q-mb-xs">New from an example</div>
          <ExamplesGallery class="examples" @pick="fromExample" />

          <div class="text-subtitle2 q-mt-md">Saved projects</div>
          <div v-if="!s.projects.length" class="text-caption dim q-mt-xs">None yet: Save (Ctrl S) keeps the scene as a project.</div>
          <q-list separator class="q-mt-xs project-list">
            <q-item v-for="p in s.projects" :key="p.id" clickable :active="p.id === s.project?.id" @click="open(p.id)">
              <q-item-section>
                <q-item-label>{{ p.name }}</q-item-label>
                <q-item-label caption>Saved {{ ago(p.saved) }}<q-tooltip>{{ when(p.saved) }}</q-tooltip></q-item-label>
              </q-item-section>
              <q-item-section side>
                <div class="row no-wrap">
                  <q-btn flat dense round size="sm" @click.stop><Pencil :size="15" />
                    <q-tooltip>Rename</q-tooltip>
                    <q-popup-edit v-slot="scope" :model-value="p.name" auto-save @save="(name) => act(() => storage.rename(p.id, name))">
                      <q-input v-model="scope.value" dense autofocus label="Name" @keyup.enter="scope.set" />
                    </q-popup-edit>
                  </q-btn>
                  <q-btn flat dense round size="sm" @click.stop="act(() => storage.duplicate(p.id))"><Copy :size="15" /><q-tooltip>Duplicate</q-tooltip></q-btn>
                  <q-btn flat dense round size="sm" @click.stop="doomed = p"><Trash2 :size="15" /><q-tooltip>Delete</q-tooltip></q-btn>
                </div>
              </q-item-section>
            </q-item>
          </q-list>
        </q-tab-panel>

        <q-tab-panel name="snapshots">
          <div class="text-caption dim">
            Unsaved work on {{ s.untitled ? "the untitled scene" : `"${s.project?.name}"` }} is kept here each time it is let go, until Reset or
            the browser clears its storage{{ s.persisted ? "" : " when space runs low" }}.
          </div>
          <div v-if="!snapshots.length" class="text-caption dim q-mt-sm">None yet.</div>
          <q-list separator class="q-mt-xs project-list">
            <q-item v-for="k in snapshots" :key="k.time" clickable @click="restore(k.time)">
              <q-item-section avatar><img v-if="k.thumbnail" :src="k.thumbnail" class="thumbnail" alt="" /></q-item-section>
              <q-item-section><q-item-label>{{ ago(k.time) }}</q-item-label><q-tooltip>{{ when(k.time) }}</q-tooltip></q-item-section>
            </q-item>
          </q-list>
        </q-tab-panel>

        <q-tab-panel name="storage">
          <div class="text-subtitle2">Where projects are kept</div>
          <q-option-group :model-value="s.backend === 'folder' ? 'folder' : 'browser'" :options="places" @update:model-value="choose" />
          <div v-if="!s.folderSupported" class="text-caption dim q-ml-lg">This browser cannot link folders: use Chrome or Edge.</div>
          <div v-if="s.warning" class="text-caption text-warning q-mt-sm">{{ s.warning }}</div>

          <q-card v-if="s.folder" flat bordered class="q-mt-md">
            <q-card-section class="row items-center no-wrap">
              <FolderSync :size="22" />
              <div class="q-ml-sm col">
                <div class="text-body2">"{{ s.folder.name }}"</div>
                <div class="text-caption dim">{{ SYNC[s.sync]?.text ?? s.sync }}, last synced {{ when(s.syncedAt) }}</div>
              </div>
            </q-card-section>
            <q-card-section v-if="s.sync === 'needs-permission'" class="q-pt-none">
              <q-banner dense class="warn">
                The browser asks again before this page may use "{{ s.folder.name }}". Work goes on in browser storage meanwhile.
                <template #action><q-btn unelevated no-caps color="warning" label="Allow folder" @click="act(storage.allowFolder)" /></template>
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
              <q-btn flat dense no-caps label="Sync now" :disable="s.sync === 'needs-permission'" @click="act(storage.syncNow)" />
              <q-btn flat dense no-caps label="Link another folder" @click="act(storage.linkFolder)" />
              <q-btn flat dense no-caps label="Unlink" @click="act(storage.unlinkFolder)" />
            </q-card-actions>
          </q-card>
          <div v-if="s.error" class="text-caption text-negative q-mt-sm">{{ s.error }}</div>

          <q-separator class="q-my-md" />
          <div class="row items-center">
            <div class="col text-caption dim">Clears this app's projects and settings in this browser. Other apps on this site are not touched.</div>
            <q-btn outline no-caps color="negative" label="Reset this app's data" @click="resetting = true" />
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
        <q-btn v-close-popup flat no-caps label="Cancel" />
        <q-btn v-close-popup unelevated no-caps color="negative" label="Delete" @click="act(() => removeProject(doomed.id))" />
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
        <q-btn v-close-popup flat no-caps label="Cancel" />
        <q-btn unelevated no-caps color="negative" label="Reset" @click="act(resetApp)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, watch } from "vue"
import { Pencil, Copy, Trash2, FolderSync } from "lucide-vue-next"
import { status as s, storage, ui, newScene, openProject, removeProject, resetApp, restoreSnapshot } from "src/stores/scenes"
import { ago, when, SYNC, BACKENDS } from "./when.js"
import ExamplesGallery from "./ExamplesGallery.vue"

const doomed = ref(null)
const resetting = ref(false)
const act = (action) => action().catch(() => {})

const places = [
  { label: `${BACKENDS.browser.label}: kept in this browser, offline`, value: "browser" },
  { label: `${BACKENDS.folder.label}: synced with a folder you pick`, value: "folder", disable: !s.value.folderSupported },
]
const choose = (place) => act(place === "folder" ? storage.linkFolder : storage.unlinkFolder)

const fromExample = (key) => {
  ui.dialog = false
  act(() => newScene(key))
}
const snapshots = ref([])
watch(() => ui.dialog && ui.tab === "snapshots", async (shown) => shown && (snapshots.value = (await storage.snapshots().catch(() => null)) ?? []))
const restore = (time) => {
  ui.dialog = false
  act(() => restoreSnapshot(time))
}
const open = (id) => {
  ui.dialog = false
  if (id !== s.value.project?.id) act(() => openProject(id))
}
</script>

<style scoped>
.dim {
  opacity: 0.7;
}
.warn {
  border: 1px solid var(--q-warning);
  border-radius: 6px;
  background: rgba(242, 192, 55, 0.1);
}
.examples {
  max-height: 34vh;
  overflow: auto;
}
.thumbnail {
  width: 64px;
  border-radius: 3px;
}
.project-list {
  max-height: 30vh;
  overflow: auto;
}
</style>
