<template>
  <div
    class="relative flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 dark:from-slate-950 dark:via-blue-950 dark:to-blue-900"
  >
    <!-- Login Card -->
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-2xl mx-4 p-8">
      <!-- Logo Section -->
      <div class="text-center mb-6">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 dark:from-blue-800 dark:to-blue-600 rounded-full mb-4"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-gray-800 dark:text-white mb-1">Selamat Datang</h1>
        <p class="text-sm text-gray-600 dark:text-gray-400">Masuk ke akun Lapakaca Anda</p>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- Two Column Grid for Email and Password (Desktop) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Email Field -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
              >Email</label
            >
            <input
              type="email"
              v-model="email"
              placeholder="nama@email.com"
              required
              class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg text-sm transition-all focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
            />
          </div>

          <!-- Password Field -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
              >Password</label
            >
            <input
              type="password"
              v-model="password"
              placeholder="Masukkan password"
              required
              class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg text-sm transition-all focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
            />
          </div>
        </div>

        <!-- Error Message -->
        <div
          v-if="errorMessage"
          class="flex items-start gap-2 text-red-600 text-xs p-3 bg-red-50 rounded-lg border border-red-200"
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
            class="flex-shrink-0 mt-0.5"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span>{{ errorMessage }}</span>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-2.5 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-sm font-semibold rounded-lg transition-all hover:shadow-lg hover:from-blue-800 hover:to-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:shadow-none"
        >
          <span v-if="!isLoading">Masuk</span>
          <span v-else class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
                fill="none"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Memuat...
          </span>
        </button>
      </form>

      <!-- Divider -->
      <div class="relative text-center my-6">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-gray-200 dark:border-gray-700"></div>
        </div>
        <div class="relative">
          <span
            class="px-4 text-xs text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 font-medium"
            >atau masuk dengan</span
          >
        </div>
      </div>

      <!-- Social Login Buttons -->
      <div class="space-y-3">
        <!-- Google Login -->
        <button
          @click="handleGoogleLogin"
          type="button"
          :disabled="isLoading"
          class="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
              fill="#4285F4"
            />
            <path
              d="M9.003 18c2.43 0 4.467-.806 5.956-2.18L12.05 13.56c-.806.54-1.836.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.96v2.332C2.44 15.983 5.485 18 9.003 18z"
              fill="#34A853"
            />
            <path
              d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71 0-.593.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
              fill="#FBBC05"
            />
            <path
              d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.426 0 9.003 0 5.485 0 2.44 2.017.96 4.958L3.967 7.29c.708-2.127 2.692-3.71 5.036-3.71z"
              fill="#EA4335"
            />
          </svg>
          Masuk dengan Google
        </button>

        <!-- Facebook Login -->
        <button
          @click="handleFacebookLogin"
          type="button"
          :disabled="isLoading"
          class="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-[#1877F2] hover:bg-[#166FE5] text-white text-sm font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
            />
          </svg>
          Masuk dengan Facebook
        </button>
      </div>

      <!-- Register Link -->
      <p class="text-center text-xs text-gray-600 dark:text-gray-400 mt-6">
        Belum punya akun?
        <router-link
          to="/register"
          class="text-blue-700 dark:text-blue-400 font-semibold hover:text-blue-900 dark:hover:text-blue-300 hover:underline"
        >
          Daftar Sekarang
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getAuth,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
} from 'firebase/auth'
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore'

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)
const router = useRouter()

const handleLogin = async () => {
  isLoading.value = true
  errorMessage.value = ''

  const auth = getAuth()
  const db = getFirestore()

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.value, password.value)
    const user = userCredential.user

    const docRef = doc(db, 'users', user.uid)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      const userData = docSnap.data()

      // Check user role and redirect accordingly
      if (userData.role === 1) {
        // Admin user - redirect to admin dashboard
        router.push('/admin/dashboard')
      } else {
        // Regular user - redirect to homepage
        router.push('/')
      }
    } else {
      errorMessage.value = 'Data profil tidak ditemukan di database.'
    }
  } catch (error) {
    console.error(error)
    switch (error.code) {
      case 'auth/invalid-email':
        errorMessage.value = 'Format email salah.'
        break
      case 'auth/user-not-found':
        errorMessage.value = 'Email belum terdaftar.'
        break
      case 'auth/wrong-password':
        errorMessage.value = 'Password salah.'
        break
      case 'auth/invalid-credential':
        errorMessage.value = 'Email atau password salah.'
        break
      default:
        errorMessage.value = 'Gagal login: ' + error.message
    }
  } finally {
    isLoading.value = false
  }
}

const handleGoogleLogin = async () => {
  isLoading.value = true
  errorMessage.value = ''

  const auth = getAuth()
  const db = getFirestore()
  const provider = new GoogleAuthProvider()

  try {
    const result = await signInWithPopup(auth, provider)
    const user = result.user

    // Cek apakah user sudah ada di Firestore
    const docRef = doc(db, 'users', user.uid)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) {
      // Buat data user baru untuk user Google
      await setDoc(docRef, {
        nama: user.displayName || 'User Google',
        email: user.email,
        role: 'customer',
        createdAt: new Date().toISOString(),
        loginMethod: 'google',
      })
    }

    // Check user role and redirect
    const userData = (await getDoc(docRef)).data()
    if (userData.role === 1) {
      router.push('/admin/dashboard')
    } else {
      router.push('/')
    }
  } catch (error) {
    console.error(error)
    if (error.code === 'auth/popup-closed-by-user') {
      errorMessage.value = 'Login dibatalkan.'
    } else if (error.code === 'auth/cancelled-popup-request') {
      // Ignore this error - happens when multiple popups are triggered
    } else {
      errorMessage.value = 'Gagal login dengan Google: ' + error.message
    }
  } finally {
    isLoading.value = false
  }
}

const handleFacebookLogin = async () => {
  isLoading.value = true
  errorMessage.value = ''

  const auth = getAuth()
  const db = getFirestore()
  const provider = new FacebookAuthProvider()

  try {
    const result = await signInWithPopup(auth, provider)
    const user = result.user

    // Cek apakah user sudah ada di Firestore
    const docRef = doc(db, 'users', user.uid)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) {
      // Buat data user baru untuk user Facebook
      await setDoc(docRef, {
        nama: user.displayName || 'User Facebook',
        email: user.email,
        role: 'customer',
        createdAt: new Date().toISOString(),
        loginMethod: 'facebook',
      })
    }

    router.push('/')
  } catch (error) {
    console.error(error)
    if (error.code === 'auth/popup-closed-by-user') {
      errorMessage.value = 'Login dibatalkan.'
    } else if (error.code === 'auth/account-exists-with-different-credential') {
      errorMessage.value = 'Email sudah terdaftar dengan metode login lain.'
    } else if (error.code === 'auth/cancelled-popup-request') {
      // Ignore this error
    } else {
      errorMessage.value = 'Gagal login dengan Facebook: ' + error.message
    }
  } finally {
    isLoading.value = false
  }
}
</script>
