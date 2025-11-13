<script setup>

defineProps({
    texto: String,
})

</script>

<template>
    <button class="flex border rounded-lg border-green-400 bg-green-200 px-6 py-4 font-bold hover:bg-green-300" type="button">
        {{texto}}
    </button>
</template>

<style scoped>
</style>
