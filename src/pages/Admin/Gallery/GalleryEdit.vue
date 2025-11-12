<script setup>
import { useGallery } from '@/composable/Admin/Gallery/useGallery';
import { useRoute, useRouter } from 'vue-router';
const {getFullImage, getGalleries, galleries, handleFileUpload, handleEdit, name} = useGallery();

const router = useRouter();
const route = useRoute();

const id = route.params.id;
</script>

<template>
    <div class="bg-white p-8 rounded-xl shadow border border-gray-200 w-full">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Edit Gallery</h2>
            <router-link to="/admin/galleries"
                class="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                ← Back
            </router-link>
        </div>


        <!-- Form -->
        <form @submit.prevent="handleEdit(id)" class="space-y-4 w-full">
            <!-- Input: Name -->
            <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Gallery Name</label>
                <input type="text" id="name" v-model="name"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Gallery name" required>
                <!-- <div v-if="errors?.name" class="text-red-500 text-sm mt-1">{{ errors.name[0] }}</div> -->
            </div>
            <!-- Image Upload -->
            <div>
                <label for="image" class="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
                <input type="file" id="image" accept="image/*" @change="handleFileUpload"
                    class="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                <!-- <div v-if="errors?.image" class="text-red-500 text-sm mt-1">{{ errors.image[0] }}</div> -->
            </div>

            <!-- Submit Button -->
            <div class="pt-2">
                <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Save Category
                </button>
            </div>
        </form>
    </div>
</template>