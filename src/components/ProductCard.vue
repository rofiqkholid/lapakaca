<template>
  <div @click="goDetail" class="border p-3 rounded cursor-pointer">
    <img :src="product.images[0]" class="w-full h-40 object-cover" />
    <h2 class="font-bold mt-2">{{ product.name }}</h2>
    <p class="text-red-600 font-semibold">Rp {{ product.price }}</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  product: Object,
})

const goDetail = () => {
  router.push(`/product/${props.product.id}`)
}
</script>
