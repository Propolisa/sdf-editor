<template>
  <div class="picker column no-wrap">
    <div v-if="title" class="title">{{ title }}</div>
    <q-input v-model="needle" dense dark borderless clearable :autofocus="typing" placeholder="Search" class="search" @keydown.enter="pickFirst">
      <template #prepend><q-icon name="mdi-magnify" size="xs" /></template>
    </q-input>
    <q-list dense dark class="groups">
      <template v-for="g in shown" :key="g.title">
        <q-item-label header>{{ g.title }}</q-item-label>
        <q-item v-for="o in g.ops" :key="o.value" clickable v-ripple @click="emit('set-model', o)">
          <q-item-section>{{ o.title }}</q-item-section>
        </q-item>
      </template>
      <q-item v-if="!shown.length"><q-item-section class="text-grey">No results</q-item-section></q-item>
    </q-list>
  </div>
</template>

<script setup>
// The Add menu's list, as Blender's Shift A: every op at once by group, narrowed as you type
import { computed, ref } from "vue"
import SD_LIB from "src/lib/sd-lib"

defineProps({ title: { type: String, default: "" } })
const emit = defineEmits(["set-model"])
const GROUPS = { DISTANCE_FUNCTIONS: "Shapes", BOOLEAN_OPS: "Combine", DISPLACEMENT_OPS: "Deform", PRIMITIVE_OPS: "Modify" }
// a keyboard opens only where one is at hand
const typing = matchMedia("(hover: hover)").matches
const needle = ref("")

const groups = Object.entries(SD_LIB.$categories).map(([cat, ops]) => ({
  title: GROUPS[cat] ?? cat,
  ops: Object.entries(ops).map(([value, def]) => ({ value, title: def.title, label: `${def.title} (${cat})` })),
}))
const shown = computed(() => {
  const n = needle.value?.toLowerCase() ?? ""
  return groups
    .map((g) => ({ ...g, ops: g.ops.filter((o) => !n || o.title.toLowerCase().includes(n) || o.value.toLowerCase().includes(n)) }))
    .filter((g) => g.ops.length)
})
const pickFirst = () => shown.value[0] && emit("set-model", shown.value[0].ops[0])
</script>

<style scoped lang="scss">
.picker {
  width: min(280px, 86vw);
  max-height: min(60vh, 520px);
}
.title {
  padding: 10px 12px 2px;
  font-weight: 500;
}
.search {
  padding: 0 12px;
  border-bottom: 1px solid #ffffff22;
}
.groups {
  overflow-y: auto;
  .q-item {
    min-height: 40px;
  }
}
</style>
