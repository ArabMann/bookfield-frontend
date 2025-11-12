<script setup>
import Navigation from '@/pages/Admin/Navigation.vue';
</script>

<template>
    <body class="flex h-screen min-h-0 bg-gray-50">
        <Navigation/>
        <main class="flex-1 h-full overflow-y-auto p-6">
            <router-view />
        </main>
    </body>
</template>