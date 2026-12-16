<template>
  <div class="gallery" :class="{ dense }" data-examples>
    <button v-for="e in EXAMPLES" :key="e.key" class="example" :data-example="e.key" @click="emit('pick', e.key)">
      <img v-if="!missing.has(e.key)" :src="e.picture" alt="" loading="lazy" @error="missing.add(e.key)" />
      <span v-else class="blank"><Shapes :size="28" /></span>
      <span>{{ e.title }}</span>
    </button>
  </div>
</template>

<script setup>
import { reactive } from "vue"
import { Shapes } from "lucide-vue-next"
import { EXAMPLES } from "src/stores/scenes"

defineProps({ dense: Boolean })
const emit = defineEmits(["pick"])
// an example too heavy to draw ahead has no picture
const missing = reactive(new Set())
</script>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 8px;
}
.gallery.dense {
  grid-template-columns: repeat(4, 88px);
  padding: 8px;
}
.example {
  display: grid;
  gap: 4px;
  padding: 4px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.example:hover,
.example:focus-visible {
  border-color: var(--q-primary);
  background: rgba(128, 128, 128, 0.12);
}
.example img,
.blank {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 6px;
  background: #1d1f23;
  object-fit: cover;
}
.blank {
  display: grid;
  place-items: center;
  opacity: 0.6;
}
.example > span:last-child {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
