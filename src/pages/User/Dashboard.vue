<script setup>
import { useGallery } from '@/composable/User/useGallery';
import { onMounted } from 'vue';
const { loading, getGalleries, getFullUrl, galleries, get } = useGallery();

</script>

<template>
    <!-- Hero Section -->
    <section
        class="bg-center bg-no-repeat bg-cover bg-[url('/images/Carousel-Kedua.jpg')] bg-gray-700 bg-blend-multiply h-screen flex items-center justify-center text-center px-4">
        <div class="max-w-3xl">
            <h1 class="mb-4 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
                Bermain Layaknya seperti pemain profesional ?
            </h1>
            <p class="mb-8 text-base sm:text-lg lg:text-xl font-normal text-gray-300">
                Ayoo ajak teman teman kalian untuk booking lapangan dengan mudah, dan rasakan sensasi lapangan terbaik
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <router-link :to="`/user/fieldlist`" class="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-white rounded-lg bg-blue-700 hover:bg-blue-800 transition">Ayo Gabung</router-link>
            </div>
        </div>
    </section>

    <!-- Rekomendasi Lapangan -->
    <section class="py-12 px-4">
        <h3 class="font-bold text-2xl sm:text-3xl text-center mb-8">Gallery</h3>
        <div v-if="loading" class="text-center text-gray-500 py-10">
            Memuat data...
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" v-else="loading">
            
            <div class="rounded-lg shadow hover:shadow-lg transition" v-for="gallery in galleries" :key="gallery.id">
                <img :src="getFullUrl(gallery.image)" alt="Lapangan" class="rounded-xl w-full object-cover">
            </div>
        </div>
    </section>

    <!-- Map & Contact Form -->
    <section class="py-12 px-4">
        <div class="grid grid-cols-1 md:grid-cols-1 gap-8">
            <!-- Map -->
            <div class="rounded-lg overflow-hidden">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63467.3454438086!2d106.64747372167972!3d-6.169694400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f92d14a212b1%3A0xf8fa18550efecea8!2sWarung%20Reza!5e0!3m2!1sen!2sid!4v1754970691756!5m2!1sen!2sid"
                    class="w-full h-96 border-0" loading="lazy"></iframe>
            </div>

            <!-- Contact Form -->
            <!-- <form class="space-y-6 bg-white rounded-lg p-6 shadow max-w-lg w-full mx-auto" id="contactForm" novalidate>
                <div>
                    <label for="name" class="block text-sm font-medium text-gray-700">Nama</label>
                    <input type="text" id="name" name="name" required
                        class="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-indigo-400 focus:border-indigo-400"
                        placeholder="Nama lengkap">
                    <p class="mt-1 text-xs text-red-600 hidden" id="nameError">Nama wajib diisi.</p>
                </div>

                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" id="email" name="email" required
                        class="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-indigo-400 focus:border-indigo-400"
                        placeholder="name@example.com">
                    <p class="mt-1 text-xs text-red-600 hidden" id="emailError">Mohon masukkan email yang valid.</p>
                </div>

                <div>
                    <label for="message" class="block text-sm font-medium text-gray-700">Deskripsi / Pesan</label>
                    <textarea id="message" name="message" rows="3" required
                        class="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-indigo-400 focus:border-indigo-400"
                        placeholder="Tulis pesan atau deskripsi singkat..."></textarea>
                    <p class="mt-1 text-xs text-gray-500">Maksimum 1000 karakter.</p>
                </div>

                <button type="submit"
                    class="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400">
                    Kirim Pesan
                </button>
            </form> -->
        </div>
    </section>
</template>
