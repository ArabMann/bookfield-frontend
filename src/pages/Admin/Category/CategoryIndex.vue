<script setup>
import { onMounted } from 'vue'
import { useCategory } from '@/composable/Admin/Category/useCategory';

const { categories, getCategories, deleteCategory, loading } = useCategory();

onMounted(() => {
    getCategories()
})

const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
        await deleteCategory(id)
        await getCategories()
    }
}
</script>

<template>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Category</h1>
        <router-link :to="`/admin/categories/create`"
            class="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition">
            + Add Category
        </router-link>
    </div>

    <div class="bg-white border border-gray-200 rounded-xl shadow">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr>
                    <th v-if="loading" class="text-center text-gray-500 py-10" colspan="4">
                        Memuat data...
                    </th>
                </tr>
                <tr v-if="!loading">
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
                </tr>
            </thead>
            <tbody class="text-sm text-gray-700">
                <tr v-for="cat in categories" :key="cat.id" class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">{{ cat.id }}</td>
                    <td class="px-6 py-4">{{ cat.name }}</td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <router-link :to="{ name: 'categories.edit', params: { id: cat.id } }"
                                class="text-blue-600 hover:text-blue-800 transition">
                                Edit
                            </router-link>
                            <button @click="handleDelete(cat.id)" class="text-red-600 hover:text-red-800 transition">
                                Delete
                            </button>
                        </div>

                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
