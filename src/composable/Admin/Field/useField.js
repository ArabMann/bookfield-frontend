import instance from '@/composable/instance'
import { onMounted } from 'vue'
import { ref } from 'vue'

const fields = ref([])
const field = ref(null)
const errors = ref(null)
const loading = ref(false)

export function useField() {
    const url = import.meta.env.VITE_IMAGE_URL;
    const getFields = async () => {
        try {
            loading.value = true
            const res = await instance.get('fields')
            fields.value = res.data.data
        } catch (err) {
            console.error(err)
        } finally {
            loading.value = false
        }
    }

    const getField = async (id) => {
        try {
            const res = await instance.get(`fields/${id}`)
            field.value = res.data.data
        } catch (err) {
            console.error(err)
        }
    }

    const createField = async (formData) => {
        errors.value = null
        try {
            await instance.post('fields', formData)
        } catch (err) {
            errors.value = err.response?.data?.errors || null
        }
    }

    const updateField = async (id, formData) => {
        errors.value = null
        try {
            await instance.post(`fields/${id}?_method=PUT`, formData)
        } catch (err) {
            errors.value = err.response?.data?.errors || null
        }
    }

    const deleteField = async (id) => {
        try {
            await instance.delete(`fields/${id}`)
        } catch (err) {
            console.error(err)
        }
    }

    const getFullUrl = (path) => url + path;

    onMounted(() => {
        getFields()
    })
    


    return {
        fields,
        field,
        errors,
        getFields,
        getField,
        createField,
        updateField,
        deleteField,
        getFullUrl,
        loading
    }
}
