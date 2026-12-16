<template>
  <div v-show="open" class="mobile-sheet column no-wrap" data-mobile-sheet>
    <div class="sheet-head row items-center no-wrap">
      <q-tabs :model-value="tab" dense dark inline-label no-caps class="col" active-color="primary" indicator-color="primary" @update:model-value="(t) => $emit('update:tab', t)">
        <q-tab name="tree" no-caps><span class="tab"><ListTree :size="16" />Scene</span></q-tab>
        <q-tab name="props" no-caps><span class="tab"><SlidersHorizontal :size="16" />Properties</span></q-tab>
        <q-tab name="settings" no-caps><span class="tab"><Settings :size="16" />Settings</span></q-tab>
      </q-tabs>
      <q-btn flat round dark aria-label="Close" @click="$emit('update:open', false)"><ChevronDown :size="20" /></q-btn>
    </div>
    <div class="sheet-body col">
      <div id="sheet-tree" v-show="tab === 'tree'" class="fit" />
      <div id="sheet-props" v-show="tab === 'props'" class="fit" />
      <div v-show="tab === 'settings'" class="fit"><slot name="settings" /></div>
    </div>
  </div>
</template>

<script setup>
import { ListTree, SlidersHorizontal, Settings, ChevronDown } from "lucide-vue-next"

defineProps({ open: Boolean, tab: { type: String, default: "tree" } })
defineEmits(["update:open", "update:tab"])
</script>

<style scoped lang="scss">
.mobile-sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 48vh;
  z-index: 2000;
  background: #262626;
  color: #eee;
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.4);
  padding-bottom: env(safe-area-inset-bottom);
}
.sheet-head {
  border-bottom: 1px solid #3a3a3a;
  min-height: 48px;
}
.tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.sheet-body {
  min-height: 0;
  overflow: hidden;
}
.sheet-body :deep(.q-tab),
.sheet-body :deep(.q-btn) {
  min-height: 40px;
  min-width: 40px;
}
.sheet-body :deep(.tree-node) {
  min-height: 40px;
  display: flex;
  align-items: center;
}
</style>
