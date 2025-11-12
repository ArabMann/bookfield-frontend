<script setup>
import { ref } from 'vue'
import { useAuth } from '@/composable/Auth/useAuth'

const { login, errors } = useAuth()

const form = ref({
  email: '',
  password: ''
})

const handleLogin = async () => {
  await login(form.value)
}
</script>

<template>
  <div class="w-full max-w-md mx-auto h-screen flex items-center justify-center">
    <form @submit.prevent="handleLogin" class="w-full bg-white p-8 rounded-xl shadow-lg">
      <h2 class="text-3xl font-bold text-center text-blue-600 mb-8">Welcome Back</h2>

      <!-- Email Input -->
      <div class="mb-6">
        <label for="email" class="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
        <input v-model="form.email" type="email" id="email" placeholder="your@email.com" required
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" autocomplete="email" />
        <p v-if="errors?.email" class="text-red-500 text-sm mt-1">{{ errors.email[0] }}</p>
      </div>

      <!-- Password Input -->
      <div class="mb-6">
        <label for="password" class="block text-gray-700 text-sm font-medium mb-2">Password</label>
        <input v-model="form.password" type="password" id="password" placeholder="••••••••" required
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" autocomplete="current-password"/>
        <p v-if="errors?.password" class="text-red-500 text-sm mt-1">{{ errors.password[0] }}</p>
      </div>

      <!-- Error Message -->
      <p v-if="errors?.general" class="text-red-500 text-sm mb-4">{{ errors.general[0] }}</p>

      <!-- Submit Button -->
      <button type="submit"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition">
        Sign In
      </button>

      <!-- Sign Up Link -->
      <p class="mt-6 text-center text-sm text-gray-600">
        Don't have an account?
        <a href="#" class="text-blue-600 hover:underline font-medium">Sign up</a>
      </p>
    </form>
  </div>
</template>