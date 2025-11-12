<template>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Room</h1>
        <a href="/admin/room/create.html"
            class="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition">
            + Add Room
        </a>
    </div>

    <div class="bg-white border border-gray-200 rounded-xl shadow">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
                </tr>
            </thead>
            <tbody class="text-sm text-gray-700">
                <tr class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">1</td>
                    <td class="px-6 py-4">Indoor</td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <a href="/admin/room/Edit.html"
                                class="text-blue-600 hover:text-blue-800 transition">Edit</a>
                            <form method="POST" action="/admin/room/delete/1"
                                onsubmit="return confirm('Are you sure?')">
                                <button type="submit" class="text-red-600 hover:text-red-800 transition">Delete</button>
                            </form>
                        </div>
                    </td>
                </tr>
                <tr class="hover:bg-gray-50 border-t">
                    <td class="px-6 py-4">2</td>
                    <td class="px-6 py-4">Outdoor</td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <a href="/admin/room/Edit.html"
                                class="text-blue-600 hover:text-blue-800 transition">Edit</a>
                            <form method="POST" action="/admin/room/delete/1"
                                onsubmit="return confirm('Are you sure?')">
                                <button type="submit" class="text-red-600 hover:text-red-800 transition">Delete</button>
                            </form>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>