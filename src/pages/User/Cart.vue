<script setup>
import { useCart } from '@/composable/User/useCart'
import { onMounted } from 'vue'

const { getCarts, carts, getFullUrl, totalAmount } = useCart()

onMounted(() => {
  getCarts()
})

// Fungsi format harga
const formatRupiah = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value)
}
</script>

<template>
  <div class="min-h-screen max-w-2xl mx-auto py-8 px-4">
    <h1 class="text-3xl font-bold text-center mb-8">Keranjang Saya</h1>

    <!-- Kalau kosong -->
    <div v-if="carts.length === 0" class="text-center text-gray-500 py-20">
      Keranjang masih kosong.
    </div>

    <!-- Cart Item -->
    <div
      v-else
      v-for="cart in carts"
      :key="cart.id"
      class="bg-white rounded-xl shadow-md overflow-hidden mb-6 flex"
    >
      <!-- Gambar -->
      <div class="w-1/3">
        <img
          :src="getFullUrl(cart.field.image)"
          alt="Gambar Lapangan"
          class="w-full h-32 object-cover"
        />
      </div>

      <!-- Info -->
      <div class="w-2/3 p-4 flex flex-col justify-between">
        <div>
          <h2 class="text-lg font-semibold text-gray-800">
            {{ cart.field.name }}
          </h2>
          <p class="text-sm text-gray-600 mt-1">
            Schedule:
            <span class="font-medium text-gray-800">
              {{ cart.schedule.start }} - {{ cart.schedule.end }}
            </span>
          </p>
          <p class="text-sm text-gray-600">
            Tanggal:
            <span class="font-medium text-gray-800">
              {{ cart.day.name }}
            </span>
          </p>
        </div>
        <div class="mt-4 text-right">
          <span class="text-lg font-bold text-green-600">
            {{ formatRupiah(cart.price) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Total -->
    <div v-if="carts.length > 0" class="text-right text-xl font-bold mt-6">
      Total: <span class="text-green-700">{{ formatRupiah(totalAmount) }}</span>
    </div>

    <!-- Tombol -->
    <div class="text-center mt-8 flex justify-center gap-3">
      <router-link
        :to="'/user/checkout'"
        class="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-6 rounded-lg shadow transition duration-300"
      >
        Checkout
      </router-link>
      <router-link
        :to="'/user/fieldlist'"
        class="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg shadow transition duration-300"
      >
        Kembali
      </router-link>
    </div>
  </div>
</template>
    