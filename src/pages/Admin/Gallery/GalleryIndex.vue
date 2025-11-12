<script setup>
import { useGallery } from '@/composable/Admin/Gallery/useGallery';
const { galleries, getFullImage, handleDelete,loading } = useGallery();
</script>
<template>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Gallery</h1>
        <router-link to="/admin/galleries/create"
            class="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition">
            + Add Gallery
        </router-link>
    </div>

    <div class="bg-white border border-gray-200 rounded-xl shadow">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Image</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
                </tr>
                <th v-if="loading" class="text-center text-gray-500 py-10" colspan="4">
                    Memuat data...
                </th>
            </thead>
            <tbody class="text-sm text-gray-700">
                <tr v-for="gallery in galleries" :key="gallery.id" class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">{{ gallery.id }}</td>
                    <td class="px-6 py-4">{{ gallery.name }}</td>
                    <td class="px-6 py-4">
                        <img v-if="gallery.image" :src="getFullImage(gallery.image)" alt="image"
                            class="w-20 h-14 object-cover rounded" />
                    </td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <router-link :to="{ name: 'galleries.edit', params: { id: gallery.id } }"
                                class="text-blue-600 hover:text-blue-800 transition">
                                Edit
                            </router-link>
                            <button @click="handleDelete(gallery.id)"
                                class="text-red-600 hover:text-red-800 transition">
                                Delete
                            </button>
                        </div>

                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>