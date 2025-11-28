<template>
  <div class="p-4">
    <img :src="product.images[0]" class="w-full h-60 object-cover" />

    <h2 class="text-2xl font-bold mt-2">{{ product.name }}</h2>
    <p class="text-red-600 text-xl">Rp {{ product.price }}</p>

    <button class="bg-blue-600 text-white px-4 py-2 mt-4 rounded" @click="add">Add to Cart</button>

    <h3 class="text-xl mt-6 font-semibold">Reviews</h3>

    <StarRating :model-value="userRating" @rate="rateProduct" />

    <textarea v-model="comment" class="border p-2 w-full mt-3" placeholder="Add a comment..." />

    <button class="bg-green-600 text-white px-4 py-2 mt-2 rounded" @click="submitReview">
      Submit Review
    </button>

    <div class="mt-5">
      <div v-for="r in reviews" :key="r.id" class="border p-3 mt-2 rounded">
        <p class="font-bold">Rating: {{ r.rating }}</p>
        <p>{{ r.comment }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { db } from '../firebase/firebase'
import { collection, doc, getDoc, addDoc, getDocs } from 'firebase/firestore'
import StarRating from '../components/StarRating.vue'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const cart = useCartStore()

const product = ref({})
const reviews = ref([])
const userRating = ref(0)
const comment = ref('')

onMounted(async () => {
  const snap = await getDoc(doc(db, 'products', route.params.id))
  product.value = { id: snap.id, ...snap.data() }

  const rSnap = await getDocs(collection(db, 'products', route.params.id, 'reviews'))
  reviews.value = rSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
})

const rateProduct = (i) => {
  userRating.value = i
}

const submitReview = async () => {
  await addDoc(collection(db, 'products', route.params.id, 'reviews'), {
    rating: userRating.value,
    comment: comment.value,
    created_at: new Date(),
  })

  userRating.value = 0
  comment.value = ''
}

const add = () => {
  cart.addToCart(product.value)
}
</script>
