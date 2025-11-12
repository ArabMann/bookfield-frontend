<script setup>
import { useOrder } from '@/composable/Admin/Order/useOrder';
import { ref } from 'vue';

const { loading, getOrders, orders, errors } = useOrder()

const orderItems = ref([]);
const isActive = ref(false);
const showOrderItems = (order_Items) => {
    isActive.value = true;
    orderItems.value = order_Items
}
const closeOrderItems = () => {
    isActive.value = false;
}
</script>

<template>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Orders</h1>

    </div>

    <div class="bg-white border border-gray-200 rounded-xl shadow">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr v-if="!loading">
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID Transaksi</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Tanggal Transaksi</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Total Amount</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Detail</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
                </tr>
                <tr>
                    <th v-if="loading" class="text-center text-gray-500 py-10" colspan="4">
                        Memuat data...
                    </th>
                </tr>
            </thead>
            <tbody class="text-sm text-gray-700">
                <tr v-for="order in orders" :key="order.id" class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">{{ order.id }}</td>
                    <td class="px-6 py-4">{{ order.midtrans_order_id }}</td>
                    <td class="px-6 py-4">{{ order.user }}</td>
                    <td class="px-6 py-4">{{ order.date_buy }}</td>
                    <td class="px-6 py-4">{{ order.total_amount }}</td>
                    <td class="px-6 py-4" :class="order.status === `berhasil` ? `text-green-500` : `text-red-500`">{{
                        order.status }}</td>
                    <td class="px-6 py-4"><button @click="showOrderItems(order.order_items)">Detail</button></td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <router-link :to="`/admin/fields/edit/${order.id}`"
                                class="text-blue-600 hover:text-blue-800 transition">
                                Edit
                            </router-link>
                            <button @click="handleDelete(order.id)" class="text-red-600 hover:text-red-800 transition">
                                Delete
                            </button>
                        </div>

                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
        :class="isActive ? `` : `hidden`">
        <!-- Modal Box -->
        <div class="bg-white w-3/4 max-w-4xl rounded-xl shadow-lg p-6 relative">

            <!-- Tombol Close -->
            <button class="absolute top-3 right-4 text-2xl font-bold text-gray-500 hover:text-black"
                @click="closeOrderItems()">&times;</button>

            <!-- Order Info -->
            <div class="mb-4">
                <h2 class="text-xl font-semibold mb-2">Order Items</h2>
            </div>

            <!-- Table -->
            <div class="overflow-x-auto">
                <table class="w-full border-collapse">
                    <thead>
                        <tr class="bg-gray-100">
                            <th class="border px-3 py-2">Id</th>
                            <th class="border px-3 py-2">Field</th>
                            <th class="border px-3 py-2">Day</th>
                            <th class="border px-3 py-2">Price</th>
                            <th class="border px-3 py-2">Schedule</th>
                        </tr>
                    </thead>
                    <tbody v-for="orderItem in orderItems" :key="orderItem.id">
                        <tr>
                            <td class="border text-center px-3 py-2">{{ orderItem.id }}</td>
                            <td class="border text-center px-3 py-2">{{ orderItem.field }}</td>
                            <td class="border text-center px-3 py-2">{{ orderItem.day }}</td>
                            <td class="border text-center px-3 py-2">{{ orderItem.price }}</td>
                            <td class="border text-center px-3 py-2">{{ orderItem.schedule["start"] }} -
                                {{ orderItem.schedule["end"] }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>