<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
    <!-- Navigation Bar -->
    <AppHeader />

    <!-- Cart Content -->
    <section class="py-8 px-6">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Keranjang Belanja</h1>
          <p class="text-sm text-gray-600 dark:text-gray-400">Kelola produk yang akan Anda beli</p>
        </div>

        <!-- Empty State -->
        <div v-if="cart.items.length === 0" class="text-center py-16">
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
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <h3 class="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Keranjang Kosong
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Anda belum menambahkan produk ke keranjang
          </p>
          <router-link
            to="/"
            class="inline-block px-6 py-2.5 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            Mulai Belanja
          </router-link>
        </div>

        <!-- Cart Items -->
        <div v-else>
          <div class="space-y-4 mb-6">
            <div
              v-for="item in cart.items"
              :key="item.id"
              class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 flex items-center gap-4"
            >
              <!-- Product Image -->
              <div
                class="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0"
              >
                <img
                  v-if="item.image"
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover"
                />
                <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
              </div>

              <!-- Product Info -->
              <div class="flex-grow">
                <h3 class="text-sm font-semibold text-gray-800 dark:text-white mb-1">
                  {{ item.name }}
                </h3>
                <p class="text-base font-bold text-blue-900 dark:text-blue-400">
                  Rp {{ formatPrice(item.price) }}
                </p>
              </div>

              <!-- Quantity Controls -->
              <div class="flex items-center gap-3">
                <button
                  @click="decreaseQty(item.id)"
                  class="w-8 h-8 flex items-center justify-center bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
                <span class="text-sm font-semibold text-gray-800 dark:text-white w-8 text-center">{{
                  item.qty
                }}</span>
                <button
                  @click="increaseQty(item.id)"
                  class="w-8 h-8 flex items-center justify-center bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
              </div>

              <!-- Subtotal & Remove -->
              <div class="text-right">
                <p class="text-sm font-bold text-gray-800 dark:text-white mb-2">
                  Rp {{ formatPrice(item.qty * item.price) }}
                </p>
                <button
                  @click="removeItem(item.id)"
                  class="text-xs text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium transition-colors"
                >
                  Hap us
                </button>
              </div>
            </div>
          </div>

          <!-- Cart Summary -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div class="flex justify-between items-center mb-4">
              <span class="text-sm text-gray-600 dark:text-gray-400"
                >Subtotal ({{ cart.items.length }} item)</span
              >
              <span class="text-base font-semibold text-gray-800 dark:text-white"
                >Rp {{ formatPrice(cart.totalPrice) }}</span
              >
            </div>
            <div class="flex justify-between items-center mb-6 pb-4 border-b dark:border-gray-700">
              <span class="text-sm text-gray-600 dark:text-gray-400">Biaya Pengiriman</span>
              <span class="text-base font-semibold text-gray-800 dark:text-white">Gratis</span>
            </div>
            <div class="flex justify-between items-center mb-6">
              <span class="text-lg font-bold text-gray-800 dark:text-white">Total</span>
              <span class="text-xl font-bold text-blue-900 dark:text-blue-400"
                >Rp {{ formatPrice(cart.totalPrice) }}</span
              >
            </div>
            <button
              class="w-full py-3 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
import AppHeader from '../components/AppHeader.vue'

const cart = useCartStore()

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const increaseQty = (itemId) => {
  const item = cart.items.find((i) => i.id === itemId)
  if (item) {
    item.qty++
  }
}

const decreaseQty = (itemId) => {
  const item = cart.items.find((i) => i.id === itemId)
  if (item && item.qty > 1) {
    item.qty--
  }
}

const removeItem = (itemId) => {
  cart.items = cart.items.filter((i) => i.id !== itemId)
}
</script>
