<template>
    <footer class="bg-gray-800 text-gray-200">
        <div class="max-w-7xl mx-auto px-6 py-12">
            <div class="grid gap-8 md:grid-cols-2">
                <!-- Branding -->
                <div>
                    <a href="#" class="inline-flex items-center gap-3">
                        <div class="w-10 h-10 rounded-lg bg-gray-700 flex items-center justify-center font-bold">TB
                        </div>
                        <span class="text-xl font-semibold">Nama Situs</span>
                    </a>
                    <p class="mt-4 text-gray-300 text-sm">
                        Deskripsi singkat situs — mission statement ringkas yang menjelaskan siapa Anda dan apa yang
                        Anda tawarkan.
                    </p>
                    <div class="mt-6 flex gap-3">
                        <a href="#" class="p-2 rounded-md bg-gray-700 hover:bg-gray-600" aria-label="Twitter">T</a>
                        <a href="#" class="p-2 rounded-md bg-gray-700 hover:bg-gray-600" aria-label="GitHub">G</a>
                    </div>
                </div>

                <!-- Links -->
                <div class="grid grid-cols-2 gap-6">
                    <div>
                        <h4 class="text-sm font-semibold text-gray-300">Perusahaan</h4>
                        <ul class="mt-4 space-y-2 text-sm text-gray-400">
                            <li><a class="hover:text-white" href="#">Tentang</a></li>
                            <li><a class="hover:text-white" href="#">Karir</a></li>
                            <li><a class="hover:text-white" href="#">Blog</a></li>
                            <li><a class="hover:text-white" href="#">Kontak</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="text-sm font-semibold text-gray-300">Bantuan</h4>
                        <ul class="mt-4 space-y-2 text-sm text-gray-400">
                            <li><a class="hover:text-white" href="#">Pusat Bantuan</a></li>
                            <li><a class="hover:text-white" href="#">Syarat &amp; Ketentuan</a></li>
                            <li><a class="hover:text-white" href="#">Kebijakan Privasi</a></li>
                            <li><a class="hover:text-white" href="#">FAQ</a></li>
                        </ul>
                    </div>
                </div>

                <!-- Newsletter -->
            </div>

            <div
                class="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                <p>© <span id="year"></span> Nama Situs. Semua hak cipta dilindungi.</p>
                <div class="flex gap-4">
                    <a href="#" class="hover:text-white">Privasi</a>
                    <a href="#" class="hover:text-white">Syarat</a>
                    <a href="#" class="hover:text-white">Bantuan</a>
                </div>
            </div>
        </div>
    </footer>
</template>