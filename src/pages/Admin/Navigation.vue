<template>
    <!-- Sidebar Admin -->
    <aside class="w-64 h-full bg-white p-6 border-r overflow-y-auto">
        <div class="text-xl font-bold mb-10">Admin Panel</div>
        <nav class="flex flex-col space-y-2">
            <!-- <router-link to="/admin/dashboard" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Dashboard</router-link> -->
            <router-link to="/admin/categories" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Category</router-link>
            <router-link to="/admin/fields" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Field</router-link>
            <!-- <router-link to="/admin/order" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Order</router-link> -->
            <router-link to="/admin/users" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">User</router-link>
            <router-link to="/admin/rooms" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Room</router-link>
            <router-link to="/admin/days" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Day</router-link>
            <router-link to="/admin/schedules" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Schedule</router-link>
            <router-link to="/admin/galleries" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Gallery</router-link>
            <router-link to="/admin/orders" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Orders</router-link>
            <!-- <router-link to="/admin/order-items" class="px-4 py-2 hover:bg-blue-100 rounded" active-class="bg-blue-100 font-semibold">Order Items</router-link> -->
        </nav>
    </aside>
</template>
