<template>
    <q-dialog v-model="isOpen" persistent dark>
        <q-card class="bg-dark text-white" style="min-width: 400px; max-width: 800px;">
            <q-card-section class="text-h6">Controls Cheat Sheet</q-card-section>
            <q-separator dark />
            <q-card-section>
                <div><strong>General</strong></div>
                <ul>
                    <li>Click: Select (on empty space: deselect)</li>
                    <li><kbd>Esc</kbd>: Cancel transform</li>
                    <li><kbd>Shift+D</kbd>: Duplicate selection</li>
                    <li><kbd>Delete</kbd>: Delete selection</li>
                    <li><kbd>Ctrl+Z</kbd> / <kbd>Ctrl+Shift+Z</kbd> or <kbd>Ctrl+Y</kbd>: Undo / Redo</li>
                    <li><kbd>Ctrl+S</kbd>: Save (<kbd>Ctrl+Shift+S</kbd>: Save as)</li>
                    <li><kbd>Ctrl+Alt+I</kbd>: Toggle inspector</li>
                </ul>
                <div><strong>Transforms</strong></div>
                <ul>
                    <li><kbd>G</kbd>: Grab (Translate)</li>
                    <li><kbd>R</kbd>: Rotate</li>
                    <li><kbd>S</kbd>: Scale</li>
                    <li>Then:</li>
                    <ul>
                        <li><kbd>X</kbd>/<kbd>Y</kbd>/<kbd>Z</kbd>: Axis constrain</li>
                        <li>Type <kbd>0–9</kbd>/<kbd>.</kbd>: Numeric input</li>
                        <li><kbd>Backspace</kbd>: Remove digit</li>
                    </ul>
                </ul>
                <div><strong>Viewport Navigation</strong></div>
                <ul>
                    <li><kbd>1</kbd>: Front (<kbd>Ctrl+1</kbd>: Back)</li>
                    <li><kbd>3</kbd>: Left (<kbd>Ctrl+3</kbd>: Right)</li>
                    <li><kbd>7</kbd>: Top (<kbd>Ctrl+7</kbd>: Bottom)</li>
                    <li><kbd>5</kbd>: Toggle orthographic</li>
                    <li><kbd>0</kbd>: Camera view (<kbd>Ctrl+Alt+0</kbd>: Reset)</li>
                    <li><kbd>2/4/6/8</kbd>: Rotate/Pan view</li>
                    <li><kbd>.</kbd>: Zoom to selection</li>
                    <li><kbd>Home</kbd>: Frame all</li>
                    <li><kbd>/</kbd>: Local view (the selection alone)</li>
                    <li><kbd>Z</kbd>: Shading pie (hold and release on one, or tap and click)</li>
                    <li><kbd>Shift+Z</kbd>: Wireframe and back</li>
                    <li><kbd>Alt+Z</kbd>: Toggle X-ray</li>
                    <li>Scroll wheel: Zoom</li>
                </ul>
                <div><strong>Property fields</strong></div>
                <ul>
                    <li>Drag sideways: Change (<kbd>Shift</kbd>: finer, <kbd>Ctrl</kbd>: whole steps)</li>
                    <li><kbd>Ctrl</kbd>+wheel: Step the value (<kbd>Shift</kbd>: finer)</li>
                    <li><kbd>Backspace</kbd> over a field: Reset to default</li>
                    <li>Click: Type a value</li>
                </ul>
            </q-card-section>
            <q-card-actions align="right">
                <q-btn flat dark label="Close" @click="$emit('update:modelValue', false)" />
            </q-card-actions>
        </q-card>
    </q-dialog>
</template>

<script>
export default {
    name: 'CheatSheetOverlay',
    props: {
        modelValue: { type: Boolean, default: false }
    },
    emits: ['update:modelValue'],
    computed: {
        isOpen: {
            get() { return this.modelValue },
            set(v) { this.$emit('update:modelValue', v) }
        }
    }
}
</script>

<style scoped>
kbd {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    padding: 2px 4px;
    font-family: monospace;
    color: #fff;
}
</style>