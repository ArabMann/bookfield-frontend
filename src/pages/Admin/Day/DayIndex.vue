<script setup>
import { onMounted } from 'vue'
import { useDay } from '@/composable/Admin/Day/useDay'
import { ref } from 'vue'

const selectedDay = ref(null)

function openModal(day) {
    selectedDay.value = day
}

const { days, getDays, deleteDay, loading } = useDay()

const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
        await deleteDay(id)
        await getDays()
    }
}
</script>

<template>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Day</h1>
        <router-link to="/admin/days/create"
            class="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition">
            + Add Day
        </router-link>
    </div>

    <div class="bg-white border border-gray-200 rounded-xl shadow overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr v-if="!loading">
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Field</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Schedule</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
                </tr>
                <tr>
                    <th v-if="loading" class="text-center text-gray-500 py-10" colspan="4">
                        Memuat data...
                    </th>
                </tr>
            </thead>
            <tbody class="text-sm text-gray-700">
                <tr v-for="(day, index) in days" :key="day.id" class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">{{ index + 1 }}</td>
                    <td class="px-6 py-4">{{ day.field?.name ?? '-' }}</td>
                    <td class="px-6 py-4">{{ day.name }}</td>
                    <td class="px-6 py-4">
                        <button @click="openModal(day)" class="text-green-600 hover:text-green-800 transition">
                            View Schedule
                        </button>
                    </td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <!-- <router-link :to="`/admin/day/edit/${day.id}`"
                                class="text-blue-600 hover:text-blue-800 transition">Edit</router-link> -->
                            <button @click="handleDeleteDay(day.id)"
                                class="text-red-600 hover:text-red-800 transition">Delete</button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- Modal Box -->
    <div v-if="selectedDay" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
        <div class="bg-white rounded-xl p-6 w-full max-w-3xl max-h-[90vh] overflow-auto relative">
            <h2 class="text-xl font-bold mb-4">Schedule for: {{ selectedDay.name }}</h2>

            <table class="min-w-full text-sm border border-gray-200">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="px-4 py-2 border">#</th>
                        <th class="px-4 py-2 border">Start</th>
                        <th class="px-4 py-2 border">End</th>
                        <th class="px-4 py-2 border">Price</th>
                        <th class="px-4 py-2 border">Status</th>
                        <th class="px-4 py-2 border">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(item, i) in selectedDay.schedule" :key="item.id" class="hover:bg-gray-50">
                        <td class="px-4 py-2 border">{{ i + 1 }}</td>
                        <td class="px-4 py-2 border">{{ item.start }}</td>
                        <td class="px-4 py-2 border">{{ item.end }}</td>
                        <td class="px-4 py-2 border">{{ item.price }}</td>
                        <td class="px-4 py-2 border">
                            <span :class="item.is_active ? 'text-green-600' : 'text-gray-500'">
                                {{ item.is_active ? 'Active' : 'Inactive' }}
                            </span>
                        </td>
                        <td class="px-4 py-2 border">
                            <div class="flex space-x-2">
                                <router-link :to="`/admin/schedules/edit/${item.id}`"
                                    class="text-blue-600 hover:text-blue-800 transition">
                                    Edit
                                </router-link>
                                <button @click="handleDelete(item.id)"
                                    class="text-red-600 hover:text-red-800 transition">
                                    Delete
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>

            <button @click="selectedDay = null"
                class="absolute top-2 right-4 text-xl font-bold text-gray-500 hover:text-black">&times;</button>
        </div>
    </div>
</template>