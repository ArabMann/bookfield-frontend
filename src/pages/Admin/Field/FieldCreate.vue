<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useField } from '@/composable/Admin/Field/useField'
import { useCategory } from '@/composable/Admin/Category/useCategory'

const name = ref('')
const description = ref('')
const image = ref(null)
const category_id = ref('')
const room_id = ref('')

const { createField, errors } = useField()
const { categories, getCategories } = useCategory()

const router = useRouter()

onMounted(() => {
    getCategories()
})

const handleFileChange = (event) => {
    image.value = event.target.files[0]
  }
const handleSubmit = async () => {
    const formData = new FormData()
    formData.append('name', name.value)
    formData.append('description', description.value)
    formData.append('image', image.value)
    formData.append('category_id', category_id.value)
    formData.append('room_id', room_id.value)

    await createField(formData)

    if (!errors.value) {
        router.push('/admin/fields')
    }
}
</script>

<template>
    <div class="bg-white p-8 rounded-xl shadow border border-gray-200 w-full">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Create Field</h2>
            <a href="/admin/field"
                class="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                ← Back
            </a>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4 w-full">
            <!-- Input: Name -->
            <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Field Name</label>
                <input v-model="name" type="text" id="name"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter field name" required>
                <div v-if="errors?.name" class="text-red-500 text-sm mt-1">{{ errors.name[0] }}</div>
            </div>

            <!-- Description -->
            <div>
                <label for="description" class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input v-model="description" type="text" id="description"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter description" required>
                <div v-if="errors?.description" class="text-red-500 text-sm mt-1">{{ errors.description[0] }}</div>
            </div>

            <!-- Image Upload -->
            <div>
                <label for="image" class="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
                <input type="file" id="image" accept="image/*" @change="handleFileChange"
                    class="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                <div v-if="errors?.image" class="text-red-500 text-sm mt-1">{{ errors.image[0] }}</div>
            </div>

            <!-- Category -->
            <div>
                <label for="category_id" class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select v-model="category_id" id="category_id"
                    class="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="" disabled>Select a category</option>
                    <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                        {{ cat.name }}
                    </option>
                </select>
                <div v-if="errors?.category_id" class="text-red-500 text-sm mt-1">{{ errors.category_id[0] }}</div>
            </div>

            <!-- Room -->
            <div>
                <label for="room_id" class="block text-sm font-medium text-gray-700 mb-1">Room</label>
                <select v-model="room_id" id="room_id"
                    class="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="" disabled>Select a room</option>
                    <option value="1">Indoor</option>
                    <option value="2">Outdoor</option>
                </select>
                <div v-if="errors?.room_id" class="text-red-500 text-sm mt-1">{{ errors.room_id[0] }}</div>
            </div>

            <!-- Submit -->
            <div class="pt-2">
                <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Save Field
                </button>
            </div>
        </form>
    </div>
</template>
