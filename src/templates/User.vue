<script setup>
import Navigation from '@/pages/User/Navigation.vue'
import Footer from '@/pages/User/Footer.vue';
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navbar -->
    <Navigation />

    <!-- Konten Utama -->
    <main class="flex-grow">
      <router-view />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>
