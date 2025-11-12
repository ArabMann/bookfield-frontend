<script setup>
import { onMounted, computed } from 'vue'
import { useFieldList } from '@/composable/User/useFieldList'
import { useCart } from '@/composable/User/useCart'
import { useRoute, useRouter } from 'vue-router'

const { carts, getCarts, selectedDayId, isInCart, handleCartToggle, toggleDay } = useCart()
const { field, getFullUrl, getField, tanggal, waktu } = useFieldList()

const route = useRoute()
const router = useRouter()

onMounted(() => {
  getField(route.params.slug)
  getCarts()
})

// Filter out days that are before `tanggal` (assumes field.day[].name and `tanggal` are ISO date strings like YYYY-MM-DD)
const availableDays = computed(() => {
  if (!field || !field.value) return []
  if (!Array.isArray(field.value.day)) return []
  try {
    const minDate = new Date(tanggal.value)
    return field.value.day.filter(d => {
      const dayDate = new Date(d.name)
      return !isNaN(dayDate) && dayDate >= minDate
    })
  } catch (e) {
    // fallback: return all days if parsing fails
    return field.value.day
  }
})

// helper: parse "HH:mm" into minutes since midnight
function hhmmToMinutes(hhmm) {
  if (!hhmm) return 0
  const parts = String(hhmm).split(':')
  const h = parseInt(parts[0] || 0, 10)
  const m = parseInt(parts[1] || 0, 10)
  return (isNaN(h) ? 0 : h) * 60 + (isNaN(m) ? 0 : m)
}

// determine if schedule start is in the past relative to waktu (assumes both are HH:mm strings)
function isPast(scheduleStart) {
  try {
    const nowMins = hhmmToMinutes(waktu.value)
    const startMins = hhmmToMinutes(scheduleStart)
    return startMins <= nowMins
  } catch (e) {
    return false
  }
}

// readable price helper
const formatPrice = (value) => {
  try {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)
  } catch (e) {
    return `Rp ${value}`
  }
}

function goBack() {
  router.back()
}
</script>

<template>
  <div class="min-h-screen max-w-6xl mx-auto py-6 px-4">
    <!-- Header / Back -->
    <div class="mb-6 flex items-center gap-3">
      <button @click="goBack"
        class="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm rounded-lg hover:shadow transition-shadow">
        ← Kembali
      </button>
      <div v-if="field" class="flex-1">
        <h1 class="text-xl md:text-2xl font-bold text-gray-800 truncate">{{ field.name }}</h1>
        <p class="text-sm text-gray-500 mt-0.5">{{ field.category?.name }} • {{ field.room?.name }}</p>
      </div>
    </div>

    <!-- Main layout -->
    <div v-if="!field" class="animate-pulse min-h-[420px] flex items-center justify-center rounded-xl bg-gray-50">
      <div class="text-gray-500">Memuat data lapangan...</div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      <!-- Left: Image + Quick info -->
      <div class="md:col-span-1 space-y-4">
        <div class="rounded-2xl overflow-hidden shadow-md bg-gray-100">
          <img :src="getFullUrl(field.image)" :alt="`Foto ${field.name}`" class="w-full h-64 object-cover" />
        </div>

        <div class="p-4 bg-white rounded-2xl shadow-sm">
          <p class="text-sm text-gray-600">Deskripsi singkat</p>
          <p class="mt-2 text-gray-700 text-sm leading-relaxed">{{ field.description }}</p>
        </div>

        <div class="p-4 bg-white rounded-2xl shadow-sm">
          <p class="text-xs text-gray-500">Total di cart</p>
          <p class="mt-1 font-semibold">{{ carts?.length || 0 }} item</p>
        </div>
      </div>

      <!-- Right: Schedule and slots -->
      <div class="md:col-span-2">
        <div class="bg-white p-4 rounded-2xl shadow-sm">
          <h2 class="text-lg font-semibold text-gray-800 mb-3">Jadwal Tersedia</h2>

          <div v-if="(!field.day || field.day.length === 0) && availableDays.length === 0" class="text-gray-500 italic">
            Belum ada jadwal tersedia.
          </div>

          <div v-else>
            <!-- Carousel Hari -->
            <div class="flex items-center justify-between mb-4">
              <div class="flex-1 overflow-x-auto scrollbar-hide py-2">
                <div class="flex gap-3 w-max">
                  <button v-for="day in availableDays" :key="day.id"
                    @click="toggleDay(day.id)"
                    :aria-pressed="selectedDayId === day.id"
                    class="min-w-[150px] p-3 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-blue-300"
                    :class="selectedDayId === day.id ? 'bg-blue-600 text-white font-semibold shadow-md' : 'bg-gray-50 text-gray-700'">
                    <p class="text-sm font-medium">Tanggal</p>
                    <p class="text-sm">{{ day.name }}</p>
                    <p class="text-xs text-gray-400 mt-1">Slot: {{ day.total }}</p>
                  </button>
                </div>
              </div>

              <div class="flex-none ml-4 text-xs text-gray-500">Tampilkan mulai dari: <span class="font-medium">{{ tanggal }}</span></div>
            </div>

            <!-- Slot Jam -->
            <div v-for="day in availableDays" :key="`slots-${day.id}`">
              <div v-if="selectedDayId === day.id" class="mt-2">
                <h3 class="text-md font-medium mb-3 text-gray-700">Jam Tersedia — {{ day.name }}</h3>

                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <button v-for="schedule in day.schedule" :key="schedule.id"
                    @click="handleCartToggle(day, schedule)"
                    :disabled="(!schedule.is_active) || isPast(schedule.start)"
                    :aria-disabled="(!schedule.is_active) || isPast(schedule.start)"
                    class="p-4 border rounded-xl text-left transition shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-1"
                    :class="{
                      'bg-gray-100 text-gray-400 cursor-not-allowed': !schedule.is_active || isPast(schedule.start),
                      'bg-green-50 text-green-800 font-semibold hover:bg-green-100 cursor-pointer': schedule.is_active && !isPast(schedule.start)
                    }">

                    <div class="flex justify-between items-center">
                      <div>
                        <div class="text-sm">{{ schedule.start }} — {{ schedule.end }}</div>
                        <div class="text-xs mt-1">{{ formatPrice(schedule.price) }}</div>
                      </div>
                      <div class="text-right text-xs">
                        <div>{{ schedule.is_active ? (isInCart(schedule.id) ? '✅ Di Cart' : 'Tersedia') : 'Booked' }}</div>
                        <div v-if="isPast(schedule.start)" class="text-xxs text-red-500">Lewat</div>
                      </div>
                    </div>

                  </button>
                </div>

                <!-- Empty state when no slots -->
                <div v-if="!Array.isArray(day.schedule) || day.schedule.length === 0" class="text-gray-500 italic mt-3">
                  Tidak ada slot pada hari ini.
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
/* Hilangkan scrollbar horizontal di carousel */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* small utility */
.text-xxs { font-size: 10px; }
</style>