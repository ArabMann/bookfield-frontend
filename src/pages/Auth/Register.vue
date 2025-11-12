<template>
    <div class="w-full max-w-2xl mx-4">
        <form class="bg-white rounded-xl shadow-lg p-8">
            <h2 class="text-3xl font-bold text-center text-blue-600 mb-8">Create Account</h2>

            <!-- First Row: Username and Email -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <!-- Username -->
                <div>
                    <label for="username" class="block text-gray-700 text-sm font-medium mb-2">
                        Username
                    </label>
                    <input type="text" id="username" placeholder="johndoe123" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                <!-- Email -->
                <div>
                    <label for="email" class="block text-gray-700 text-sm font-medium mb-2">
                        Email Address
                    </label>
                    <input type="email" id="email" placeholder="your@email.com" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
            </div>

            <!-- Second Row: Phone and Birth Date -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <!-- Phone Number -->
                <div>
                    <label for="phone" class="block text-gray-700 text-sm font-medium mb-2">
                        Phone Number
                    </label>
                    <div class="flex">
                        <select class="w-1/3 px-3 py-3 border border-gray-300 rounded-l-lg bg-gray-50">
                            <option>+62</option>
                            <option>+1</option>
                            <option>+44</option>
                        </select>
                        <input type="tel" id="phone" placeholder="81234567890" required
                            class="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                </div>

                <!-- Birth Date -->
                <div>
                    <label for="birthdate" class="block text-gray-700 text-sm font-medium mb-2">
                        Birth Date
                    </label>
                    <input type="date" id="birthdate" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
            </div>

            <!-- Password Fields -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <!-- Password -->
                <div>
                    <label for="password" class="block text-gray-700 text-sm font-medium mb-2">
                        Password
                    </label>
                    <input type="password" id="password" placeholder="••••••••" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                <!-- Confirm Password -->
                <!-- <div>
                    <label for="confirm-password" class="block text-gray-700 text-sm font-medium mb-2">
                        Confirm Password
                    </label>
                    <input type="password" id="confirm-password" placeholder="••••••••" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div> -->
            </div>

            <!-- Terms Checkbox -->
            <!-- <div class="flex items-center mb-6">
                <input id="terms" type="checkbox" required
                    class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                <label for="terms" class="ml-2 text-sm text-gray-600">
                    I agree to the
                    <a href="#" class="text-blue-600 hover:underline">Terms and Conditions</a>
                </label>
            </div> -->

            <!-- Submit Button -->
            <button type="submit"
                class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
                Register Now
            </button>

            <!-- Login Link -->
            <p class="text-center text-sm text-gray-600 mt-6">
                Already have an account?
                <a href="#" class="text-blue-600 hover:underline font-medium">Sign in</a>
            </p>
        </form>
    </div>
</template>