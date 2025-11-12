<script setup>
import { useDay } from '@/composable/Admin/Day/useDay';
import { useSchedule } from '@/composable/Schedule/useSchedule';
import { useRoute } from 'vue-router';

const { getDays, days } = useDay();
const { handleSubmitSchedule, start, end, price, day_id } = useSchedule();

const route = useRoute();
const id = route.params.id;

</script>
<template>
    <div class="bg-white p-8 rounded-xl shadow border border-gray-200 w-full">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Edit Schedule</h2>
            <router-link to="/admin/schedules"
                class="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                ← Back
            </router-link>
        </div>
        <form @submit.prevent="handleSubmitSchedule(id)">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-end relative">
                <div>
                    <label for="day_id" class="block text-sm font-medium text-gray-700 mb-1">Day</label>
                    <select class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500">
                        <option value="" disabled>Select a Day</option>
                        <option v-for="day in days" :key="day.id" :value="day.id" :v-model="day_id">{{ day.name }}
                        </option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                    <input type="time" v-model="start"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                    <input type="time" v-model="end"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
                <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input type="number" step="0.01" v-model="price"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
            </div>
            <div class="pt-2">
                <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Edit Schedule
                </button>
            </div>
        </form>
    </div>
</template>