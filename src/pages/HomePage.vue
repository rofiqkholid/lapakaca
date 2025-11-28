<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
    <!-- Navigation Bar -->
    <AppHeader />

    <!-- Hero Section -->
    <section
      class="bg-gradient-to-r from-slate-900 to-blue-900 dark:from-slate-950 dark:to-blue-950 text-white py-12 px-6"
    >
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-3xl font-bold mb-2">Selamat Datang di Lapakaca</h1>
        <p class="text-sm opacity-90">Temukan produk terbaik dengan harga terjangkau</p>
      </div>
    </section>

    <!-- Products Section -->
    <section class="py-8 px-6">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-1">Produk Pilihan</h2>
          <p class="text-sm text-gray-600 dark:text-gray-400">Jelajahi koleksi produk kami</p>
        </div>

        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-12">
          <div
            class="w-12 h-12 border-3 border-gray-200 dark:border-gray-700 border-t-blue-600 rounded-full animate-spin mx-auto mb-3"
          ></div>
          <p class="text-sm text-gray-600 dark:text-gray-400">Memuat produk...</p>
        </div>

        <!-- Empty State -->
        <div v-else-if="products.length === 0" class="text-center py-12">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="mx-auto mb-4 text-gray-400"
          >
            <path
              d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
            ></path>
          </svg>
          <h3 class="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-1">
            Belum Ada Produk
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Produk akan muncul di sini ketika sudah ditambahkan
          </p>
        </div>

        <!-- Products Grid -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <div
            v-for="product in products"
            :key="product.id"
            @click="goToProduct(product.id)"
            class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
          >
            <!-- Product Image -->
            <div class="relative h-48 bg-gray-100 overflow-hidden">
              <img
                :src="product.images?.[0] || '/placeholder.png'"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div
                v-if="product.stock < 10 && product.stock > 0"
                class="absolute top-2 right-2 px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded-md"
              >
                Stok Terbatas
              </div>
              <div
                v-if="product.stock === 0"
                class="absolute top-2 right-2 px-2 py-1 bg-red-600 text-white text-xs font-medium rounded-md"
              >
                Habis
              </div>
            </div>

            <!-- Product Info -->
            <div class="p-4">
              <h3 class="text-sm font-semibold text-gray-800 dark:text-white mb-1 line-clamp-2">
                {{ product.name }}
              </h3>
              <p
                v-if="product.description"
                class="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2"
              >
                {{ truncateText(product.description, 60) }}
              </p>

              <!-- Footer -->
              <div class="flex justify-between items-center pt-3 border-t dark:border-gray-700">
                <p class="text-base font-bold text-blue-900 dark:text-blue-400">
                  Rp {{ formatPrice(product.price) }}
                </p>
                <button
                  @click.stop="goToProduct(product.id)"
                  class="px-3 py-1.5 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-xs font-semibold rounded-lg hover:shadow-md transition-all"
                >
                  Detail
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { db } from '../firebase/firebase'
import { collection, getDocs } from 'firebase/firestore'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'

const router = useRouter()
const products = ref([])
const isLoading = ref(true)

onMounted(async () => {
  try {
    const snap = await getDocs(collection(db, 'products'))
    products.value = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error fetching products:', error)
  } finally {
    isLoading.value = false
  }
})

const goToProduct = (id) => {
  router.push(`/product/${id}`)
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const truncateText = (text, maxLength) => {
  if (!text) return ''
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
