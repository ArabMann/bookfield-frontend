<script setup>
import { useFieldList } from '@/composable/User/useFieldList'
const { fields, loading, getFields, getFullUrl } = useFieldList()
</script>

<template>
    <div class="min-h-screen bg-gray-100 p-6 ">
        <div class="max-w-6xl mx-auto">
            <h1 class="text-3xl font-bold mb-6 text-center text-gray-800">Daftar Lapangan</h1>
            <div v-if="loading" class="text-center text-gray-500 py-10">
                Memuat data...
            </div>


            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="item in fields" :key="item.id"
                    class="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden">
                    <router-link :to="`/user/fielddetail/${item.slug}`" class="block hover:brightness-95 transition duration-300">
                        <img :src="getFullUrl(item.image)" alt="field" class="w-full h-48 object-cover" />
                        <div class="p-4">
                            <h2 class="text-xl font-semibold text-gray-800 mb-1">
                                {{ item.name }}
                            </h2>
                            <p class="text-sm text-gray-600">Kategori: {{ item.category.name }}</p>
                            <p class="text-sm text-gray-600">Ruangan: {{ item.room.name }}</p>
                            <p class="text-sm text-gray-600 mt-2 line-clamp-2">
                                {{ item.description }}
                            </p>
                        </div>
                    </router-link>
                </div>
            </div>


        </div>
    </div>
</template>
