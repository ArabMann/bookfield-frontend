<template>
    <div class="bg-white p-8 rounded-xl shadow border border-gray-200 w-full">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Edit Day</h2>
            <a href="/admin/field"
                class="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                ← Back
            </a>
        </div>

        <!-- Form -->
        <form action="/admin/category/store" method="POST" class="space-y-4 w-full">
            <!-- New Inputs -->
            <div>
                <label for="field_id" class="block text-sm font-medium text-gray-700 mb-1">Field ID</label>
                <select id="field_id" name="field_id"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required>
                    <option value="" disabled selected>Select a field</option>
                    <option value="1">Field A (Indoor)</option>
                    <option value="2">Field B (Outdoor)</option>
                    <option value="3">Field C (Futsal)</option>
                </select>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label for="date" class="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input type="date" id="date" name="date"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
                <div>
                    <label for="price" class="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input type="number" step="0.01" id="price" name="price"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter price" required>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label for="start" class="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                    <input type="time" id="start" name="start"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
                <div>
                    <label for="end" class="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                    <input type="time" id="end" name="end"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required>
                </div>
            </div>

            <!-- Submit Button -->
            <div class="pt-2">
                <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Update Days
                </button>
            </div>
        </form>
    </div>

</template>