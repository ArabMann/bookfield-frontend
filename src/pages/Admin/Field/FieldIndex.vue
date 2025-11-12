<script setup>
import { useField } from '@/composable/Admin/Field/useField'

const { fields, getFields, getFullUrl, deleteField, loading } = useField()
const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
        await deleteField(id)
        await getFields()
    }
}
</script>

<template>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Field</h1>
        <router-link :to="`/admin/fields/create`"
            class="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition">
            + Add Field
        </router-link>

    </div>

    <div class="bg-white border border-gray-200 rounded-xl shadow">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr v-if="!loading">
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Category</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Room</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Description</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Image</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
                </tr>
                <tr>
                    <th v-if="loading" class="text-center text-gray-500 py-10" colspan="4">
                        Memuat data...
                    </th>
                </tr>
            </thead>
            <tbody class="text-sm text-gray-700">
                <tr v-for="item in fields" :key="item.id" class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">{{ item.id }}</td>
                    <td class="px-6 py-4">{{ item.name }}</td>
                    <td class="px-6 py-4">{{ item.category.name }}</td>
                    <td class="px-6 py-4">{{ item.room.name }}</td>
                    <td class="px-6 py-4">{{ item.description }}</td>
                    <td class="px-6 py-4">
                        <img v-if="item.image" :src="getFullUrl(item.image)" alt="image"
                            class="w-20 h-14 object-cover rounded" />
                    </td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <router-link :to="`/admin/fields/edit/${item.id}`"
                                class="text-blue-600 hover:text-blue-800 transition">
                                Edit
                            </router-link>
                            <button @click="handleDelete(item.id)" class="text-red-600 hover:text-red-800 transition">
                                Delete
                            </button>
                        </div>

                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
