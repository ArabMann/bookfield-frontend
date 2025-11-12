<script setup>
import { useSchedule } from '@/composable/Schedule/useSchedule';

const {start, end, day_id, price, loading, schedules, handleDeleteSchedule} = useSchedule();

</script>
<template>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Schedule</h1>
    </div>

    <div class="bg-white border border-gray-200 rounded-xl shadow">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr v-if="!loading">
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Start</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">End</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Price</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
                </tr>
                <tr>
                    <th v-if="loading" class="text-center text-gray-500 py-10" colspan="4">
                        Memuat data...
                    </th>
                </tr>
            </thead>
            <tbody class="text-sm text-gray-700">
                <tr v-for="schedule in schedules" :key="schedule.id" class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">{{ schedule.id }}</td>
                    <td class="px-6 py-4">{{ schedule.day.name}}</td>
                    <td class="px-6 py-4">{{ schedule.start }}</td>
                    <td class="px-6 py-4">{{ schedule.end }}</td>
                    <td class="px-6 py-4">{{ schedule.price }}</td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <router-link :to="{ name: 'schedules.edit', params: { id: schedule.id } }"
                                class="text-blue-600 hover:text-blue-800 transition">
                                Edit
                            </router-link>
                            <button @click="handleDeleteSchedule(schedule.id)" class="text-red-600 hover:text-red-800 transition">
                                Delete
                            </button>
                        </div>

                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
