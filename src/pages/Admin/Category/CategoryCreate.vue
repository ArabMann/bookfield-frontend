<script setup>
import { ref } from 'vue'
import { useCategory } from '@/composable/Admin/Category/useCategory'
import { useRouter } from 'vue-router' // jika pakai vue-router
import { useRoute } from 'vue-router' // jika pakai vue-router

const route = useRoute();
console.log(route.path)
const name = ref('')
const { createCategory, errors } = useCategory()
const router = useRouter()

const handleSubmit = async () => {
    const formData = new FormData()
    formData.append('name', name.value)

    await createCategory(formData)

    // Jika berhasil, arahkan kembali ke index
    if (!errors.value) {
        router.push('/admin/categories')
    }
}
</script>

<template>
    <div class="bg-white p-8 rounded-xl shadow border border-gray-200 w-full">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Create Category</h2>
            <router-link to="/admin/categories"
                class="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                ← Back
            </router-link>
        </div>


        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4 w-full">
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
                    Save Category
                </button>
            </div>
        </form>
    </div>
</template>
