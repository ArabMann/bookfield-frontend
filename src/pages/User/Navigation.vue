<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
    <nav :class="[
        'top-0 left-0 w-full z-50',
        route.name === 'dashboard'
            ? 'absolute bg-transparent text-white'
            : 'bg-gray-800 text-white'
    ]">
        <div class="max-w-screen-xl px-4 py-3 mx-auto">
            <div class="flex justify-center">
                <ul class="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
                    <router-link to="/" class="hover:underline" active-class="underline">
                        Dashboard
                    </router-link>
                    <router-link to="/user/fieldList" class="hover:underline" active-class="underline">
                        Field
                    </router-link>
                    <router-link to="/user/cart" class="hover:underline" active-class="underline">
                        Cart
                    </router-link>
                </ul>
            </div>
        </div>
    </nav>
</template>
