<template>
  <section class="panel" :class="{ sub, closed: !open }" :data-panel="key">
    <button type="button" class="head" :aria-expanded="open" @click="toggle">
      <ChevronRight :size="12" class="chevron" />
      <span class="title">{{ title }}</span>
      <span class="aside" @click.stop><slot name="aside" /></span>
    </button>
    <div v-show="open" class="body"><slot /></div>
  </section>
</template>

<script setup>
// A group of controls as Blender's panels: its header opens and closes it, Ctrl click opens it alone among its
// peers, and each stays as left across visits
import { computed, reactive } from "vue"
import { ChevronRight } from "lucide-vue-next"
import { storage } from "src/stores/scenes"

const props = defineProps({ title: { type: String, required: true }, id: { type: String, default: "" }, closed: Boolean, sub: Boolean })
const key = computed(() => props.id || props.title.toLowerCase())
const open = computed({
  get: () => opened[key.value] ?? !props.closed,
  set: (on) => {
    opened[key.value] = on
    storage.prefs.set("panels", { ...opened })
  },
})

function toggle(event) {
  if (!(event.ctrlKey || event.metaKey)) return (open.value = !open.value)
  for (const peer of event.currentTarget.closest(".panel").parentElement.querySelectorAll(":scope > .panel"))
    opened[peer.dataset.panel] = false
  open.value = true
}
</script>

<script>
const opened = reactive(storage.prefs.get("panels", {}) ?? {})
</script>

<style scoped>
.panel {
  margin: 0 8px 6px;
  background: var(--ui-section);
  border-radius: var(--ui-radius-inner);
}
.panel.sub {
  margin: 2px 0 0;
  background: rgba(255, 255, 255, 0.03);
}
.head {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border: 0;
  background: none;
  color: #e0e0e0;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.sub > .head {
  height: 24px;
  font-weight: 500;
  color: #c8c8c8;
}
.head:hover {
  color: #fff;
}
.chevron {
  flex: none;
  color: #999;
  transform: rotate(90deg);
  transition: transform 0.15s;
}
.closed .chevron {
  transform: none;
}
.title {
  flex: 1;
}
.aside {
  display: flex;
  align-items: center;
}
.body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 2px 8px 8px;
}
.sub > .body {
  padding: 2px 6px 6px;
}
@media (pointer: coarse) {
  .head {
    height: 40px;
  }
}
</style>
