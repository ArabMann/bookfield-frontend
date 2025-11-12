<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCategory } from '@/composable/Admin/Category/useCategory'

const name = ref('')
const { getCategory, updateCategory, errors, category } = useCategory()

const route = useRoute()
const router = useRouter()
const id = route.params.id

onMounted(async () => {
    await getCategory(id)
    if (category.value) {
        name.value = category.value.name
    }
})

const handleUpdate = async () => {
    const formData = new FormData()
    formData.append('name', name.value)

    await updateCategory(id, formData)

    if (!errors.value) {
        router.push('/admin/categories')
    }
}
</script>


<template>
    <div class="bg-white p-8 rounded-xl shadow border border-gray-200 w-full">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Edit Category</h2>
            <router-link to="/admin/categories"
                class="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                ← Back
            </router-link>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleUpdate" class="space-y-4 w-full">
            <!-- Input: Name -->
            <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                <input type="text" id="name" v-model="name"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter category name" required>
                <div v-if="errors?.name" class="text-red-500 text-sm mt-1">{{ errors.name[0] }}</div>
            </div>

            <!-- Submit Button -->
            <div class="pt-2">
                <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Update Category
                </button>
            </div>
        </form>
    </div>
</template>
