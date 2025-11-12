<script setup>
import { ref, onMounted } from 'vue'
import { useDay } from '@/composable/Admin/Day/useDay'
import { useField } from '@/composable/Admin/Field/useField'
import { useRouter } from 'vue-router'

const { createDay, errors } = useDay()
const { fields, getFields } = useField()
const router = useRouter()

const form = ref({
    field_id: '',
    date: ''
})

const slots = ref([
    { start: '', end: '', price: '' }
])

const addSlot = () => {
    slots.value.push({ start: '', end: '', price: '' })
}

const removeSlot = (index) => {
    slots.value.splice(index, 1)
}

onMounted(() => {
    getFields()
})

const submitForm = async () => {
    if (slots.value.length === 0) {
        alert('Minimal satu slot diperlukan.')
        return
    }

    const payload = {
        name: form.value.date, // sesuai backend
        field_id: form.value.field_id,
        start: slots.value.map(slot => slot.start),
        end: slots.value.map(slot => slot.end),
        price: slots.value.map(slot => slot.price)
    }

    await createDay(payload)

    if (!errors.value || Object.keys(errors.value).length === 0) {
        router.push('/admin/days')
    }
}
</script>

<template>
    <div class="bg-white p-8 rounded-xl shadow border border-gray-200 w-full">
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Create Day</h2>
            <router-link to="/admin/day"
                class="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                ← Back
            </router-link>
        </div>

        <form @submit.prevent="submitForm" class="space-y-4 w-full">
            <div>
                <label for="field_id" class="block text-sm font-medium text-gray-700 mb-1">Field</label>
                <select v-model="form.field_id" id="field_id"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500">
                    <option value="" disabled>Select a field</option>
                    <option v-for="field in fields" :key="field.id" :value="field.id">{{ field.name }}</option>
                </select>
                <p v-if="errors?.field_id" class="text-red-500 text-sm mt-1">{{ errors.field_id[0] }}</p>
            </div>

            <div>
                <label for="date" class="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input v-model="form.date" type="date" id="date"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                <p v-if="errors?.name" class="text-red-500 text-sm mt-1">{{ errors.name[0] }}</p>
            </div>

            <div v-for="(slot, index) in slots" :key="index"
                class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end relative">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                    <input type="time" v-model="slot.start"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                    <input type="time" v-model="slot.end"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
                <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input type="number" step="0.01" v-model="slot.price"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        required>
                    <button v-if="slots.length > 1" type="button" @click="removeSlot(index)"
                        class="absolute -top-3 -right-3 text-red-500 text-xl font-bold">×</button>
                </div>
            </div>

            <button type="button" @click="addSlot" class="text-sm text-blue-600 hover:underline mb-4">
                + Tambah Slot
            </button>

            <div class="pt-2">
                <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Save Day
                </button>
            </div>
        </form>
    </div>
</template>
