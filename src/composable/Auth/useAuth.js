import { ref } from 'vue'
import instance from '@/composable/instance'
import { useRouter } from 'vue-router'

export function useAuth() {
    const user = ref(null)
    const token = ref(sessionStorage.getItem('token') || null)
    const role = ref(sessionStorage.getItem('role') || null)
    const router = useRouter()
    const errors = ref(null)

    const login = async (credentials) => {
        errors.value = null
        try {
            const response = await instance.post('/auth/login', credentials)
            const accessToken = response.data.Token
            const userData = response.data.data

            token.value = accessToken
            user.value = userData
            role.value = userData.role

            sessionStorage.setItem('token', accessToken)
            sessionStorage.setItem('role', userData.role.name)

            // Arahkan berdasarkan role
            if (userData.role.name === 'Admin') {
                router.push('/admin/categories')
            } else if (userData.role.name === 'Customer') {
                router.push('/')
            } else {
                router.push('/login') // fallback
            }
        } catch (err) {
            if (err.response && err.response.status === 422) {
                errors.value = err.response.data.errors
            } else {
                errors.value = { general: ['Login failed. Check your credentials.'] }
            }
        }
    }

    const logout = () => {
        token.value = null
        user.value = null
        role.value = null
        sessionStorage.clear()
        delete instance.defaults.headers.common['Authorization']
        router.push('/login')
    }

    const isAuthenticated = () => !!token.value

    return {
        user,
        token,
        role,
        errors,
        login,
        logout,
        isAuthenticated
    }
}
