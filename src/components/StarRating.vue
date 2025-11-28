<template>
  <div class="flex">
    <span
      v-for="i in 5"
      :key="i"
      class="cursor-pointer text-yellow-400 text-2xl"
      @click="$emit('rate', i)"
    >
      {{ i <= modelValue ? '★' : '☆' }}
    </span>
  </div>
</template>

<script setup>
defineProps({
  modelValue: Number,
})

defineEmits(['rate'])
</script>
