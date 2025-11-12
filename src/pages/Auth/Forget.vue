<template>
    <div class="w-full max-w-md mx-4">
        <div class="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
            <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Lupa Password</h2>

            <form action="/lupa-password" method="POST">
                <label class="block mb-4">
                    <span class="text-gray-700">Email</span>
                    <input type="email" name="email" required
                        class="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Masukkan email anda" />
                </label>

                <button type="submit"
                    class="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300">
                    Kirim Link Reset
                </button>
            </form>

            <div class="mt-6 text-center">
                <a href="/login" class="text-sm text-blue-600 hover:underline">Kembali ke Login</a>
            </div>
        </div>
    </div>
</template>