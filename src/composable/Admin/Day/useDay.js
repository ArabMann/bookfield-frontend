import { onMounted, ref } from 'vue'
import instance from '@/composable/instance'

export function useDay() {
    const days = ref([])
    const day = ref(null)
    const errors = ref(null)
    const loading = ref(false)

    const getDays = async () => {
        try {
            loading.value = true
            const response = await instance.get('days')
            days.value = response.data.data
        } catch (err) {
            console.error(err)
        }finally {
            loading.value = false
        }
    }

    const getDay = async (id) => {
        try {
            const response = await instance.get(`days/${id}`)
            day.value = response.data.data
        } catch (err) {
            console.error(err)
        }
    }

    const createDay = async (formData) => {
        errors.value = null
        try {
            await instance.post('days', formData)
        } catch (err) {
            if (err.response && err.response.status === 422) {
                errors.value = err.response.data.errors
            }
        }
    }

    const updateDay = async (id, formData) => {
        errors.value = null
        try {
            await instance.post(`days/${id}?_method=PUT`, formData)
        } catch (err) {
            if (err.response && err.response.status === 422) {
                errors.value = err.response.data.errors
            }
        }
    }

    const deleteDay = async (id) => {
        try {
            await instance.delete(`days/${id}`)
        } catch (err) {
            console.error(err)
        }
    }

    onMounted(() => {
        getDays();
    });

    return {
        days,
        day,
        errors,
        getDays,
        getDay,
        createDay,
        updateDay,
        deleteDay, loading
    }
}
