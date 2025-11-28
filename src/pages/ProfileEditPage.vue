<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
    <!-- Navigation Bar -->
    <AppHeader />

    <!-- Main Content -->
    <section class="py-8 px-6">
      <div class="max-w-7xl mx-auto">
        <!-- Back Button -->
        <button
          @click="router.push('/')"
          class="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 mb-6 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span class="font-medium">Kembali</span>
        </button>

        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">Profil Saya</h1>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Kelola informasi profil Anda untuk meningkatkan pengalaman berbelanja
          </p>
        </div>

        <!-- Loading State -->
        <div v-if="authStore.loading && !formData.name" class="text-center py-12">
          <div
            class="w-12 h-12 border-3 border-gray-200 dark:border-gray-700 border-t-blue-600 rounded-full animate-spin mx-auto mb-3"
          ></div>
          <p class="text-sm text-gray-600 dark:text-gray-400">Memuat data profil...</p>
        </div>

        <!-- Profile Form -->
        <div v-else class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 sm:p-8">
          <!-- Success Message -->
          <div
            v-if="successMessage"
            class="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-start gap-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <p class="text-sm text-green-800 dark:text-green-300">{{ successMessage }}</p>
          </div>

          <!-- Error Message -->
          <div
            v-if="errorMessage"
            class="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
            <p class="text-sm text-red-800 dark:text-red-300">{{ errorMessage }}</p>
          </div>

          <form @submit.prevent="handleSubmit">
            <!-- Profile Picture Placeholder -->
            <div class="flex justify-center mb-8">
              <div
                class="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-3xl font-bold shadow-lg"
              >
                {{ getInitials(formData.name) }}
              </div>
            </div>

            <!-- Two Column Grid Layout for Desktop -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
              <!-- Left Column -->
              <div class="space-y-6">
                <!-- Name Field -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nama Lengkap <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="formData.name"
                    type="text"
                    required
                    placeholder="Masukkan nama lengkap"
                    class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <!-- Email Field (Read-only) -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    v-model="formData.email"
                    type="email"
                    disabled
                    class="w-full px-4 py-2.5 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 cursor-not-allowed"
                  />
                  <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Email tidak dapat diubah
                  </p>
                </div>

                <!-- Phone Field -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    v-model="formData.phone"
                    type="tel"
                    placeholder="Contoh: 081234567890"
                    class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <!-- Date of Birth -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tanggal Lahir
                  </label>
                  <input
                    v-model="formData.dateOfBirth"
                    type="date"
                    class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <!-- Gender -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Jenis Kelamin
                  </label>
                  <div class="flex gap-6">
                    <label class="flex items-center cursor-pointer">
                      <input
                        v-model="formData.gender"
                        type="radio"
                        value="male"
                        class="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Laki-laki</span>
                    </label>
                    <label class="flex items-center cursor-pointer">
                      <input
                        v-model="formData.gender"
                        type="radio"
                        value="female"
                        class="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Perempuan</span>
                    </label>
                  </div>
                </div>
              </div>

              <!-- Right Column -->
              <div class="space-y-6">
                <!-- Address Field -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Alamat Lengkap
                  </label>
                  <textarea
                    v-model="formData.address"
                    rows="4"
                    placeholder="Masukkan alamat lengkap (jalan, RT/RW, kelurahan)"
                    class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>

                <!-- City and Postal Code Row -->
                <div class="grid grid-cols-2 gap-4">
                  <!-- City -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Kota
                    </label>
                    <input
                      v-model="formData.city"
                      type="text"
                      placeholder="Contoh: Jakarta"
                      class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <!-- Postal Code -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Kode Pos
                    </label>
                    <input
                      v-model="formData.postalCode"
                      type="text"
                      placeholder="12345"
                      maxlength="5"
                      class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <!-- Bio -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Bio
                  </label>
                  <textarea
                    v-model="formData.bio"
                    rows="4"
                    placeholder="Ceritakan sedikit tentang diri Anda"
                    maxlength="200"
                    class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  ></textarea>
                  <p class="mt-1 text-xs text-gray-500 dark:text-gray-400 text-right">
                    {{ formData.bio?.length || 0 }}/200 karakter
                  </p>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="button"
                @click="router.push('/')"
                class="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
              >
                Batal
              </button>
              <button
                type="submit"
                :disabled="authStore.loading"
                class="flex-1 px-6 py-3 bg-gradient-to-r from-blue-900 to-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <svg
                  v-if="authStore.loading"
                  class="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                {{ authStore.loading ? 'Menyimpan...' : 'Simpan Perubahan' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import AppHeader from '../components/AppHeader.vue'

const router = useRouter()
const authStore = useAuthStore()
const successMessage = ref('')
const errorMessage = ref('')

const formData = ref({
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  dateOfBirth: '',
  gender: '',
  bio: '',
})

onMounted(async () => {
  const auth = getAuth()
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      authStore.setUser(user)
      await authStore.fetchUserData(user.uid)
    } else {
      router.push('/login')
    }
  })
})

// Watch for userData changes and update form
watch(
  () => authStore.userData,
  (newData) => {
    if (newData) {
      formData.value = {
        name: newData.name || '',
        email: newData.email || authStore.user?.email || '',
        phone: newData.phone || '',
        address: newData.address || '',
        city: newData.city || '',
        postalCode: newData.postalCode || '',
        dateOfBirth: newData.dateOfBirth || '',
        gender: newData.gender || '',
        bio: newData.bio || '',
      }
    }
  },
  { immediate: true },
)

const handleSubmit = async () => {
  successMessage.value = ''
  errorMessage.value = ''

  if (!formData.value.name.trim()) {
    errorMessage.value = 'Nama lengkap harus diisi'
    return
  }

  try {
    await authStore.updateUserProfile({
      name: formData.value.name.trim(),
      phone: formData.value.phone.trim(),
      address: formData.value.address.trim(),
      city: formData.value.city.trim(),
      postalCode: formData.value.postalCode.trim(),
      dateOfBirth: formData.value.dateOfBirth,
      gender: formData.value.gender,
      bio: formData.value.bio.trim(),
    })

    successMessage.value = 'Profil berhasil diperbarui!'

    // Hide success message after 3 seconds
    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  } catch (error) {
    errorMessage.value = 'Gagal memperbarui profil. Silakan coba lagi.'
    console.error('Error updating profile:', error)
  }
}

const getInitials = (name) => {
  if (!name) return 'U'
  const parts = name.trim().split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return name.substring(0, 2).toUpperCase()
}
</script>

<style scoped>
/* Custom scrollbar for textareas */
textarea::-webkit-scrollbar {
  width: 8px;
}

textarea::-webkit-scrollbar-track {
  background: transparent;
}

textarea::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.dark textarea::-webkit-scrollbar-thumb {
  background: #475569;
}
</style>
