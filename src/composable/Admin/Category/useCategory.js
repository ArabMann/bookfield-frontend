import instance from '@/composable/instance'
import { ref } from 'vue'

const categories = ref([])
const category = ref(null)
const loading = ref(false)
const errors = ref(null)

export function useCategory() {
    // Get all categories
    const getCategories = async () => {
        try {
            loading.value = true;
            const response = await instance.get('categories');
            categories.value = response.data.data // Laravel biasanya pake resource
        } catch (err) {
            console.error(err)
        }finally {
            loading.value = false;
        }
    }

    // Get single category (for edit)
    const getCategory = async (id) => {
        try {
            const response = await instance.get(`categories/${id}`)
            category.value = response.data.data
        } catch (err) {
            console.error(err)
        }
    }

    // Create new category
    const createCategory = async (formData) => {
        errors.value = null
        try {
            await instance.post('categories', formData)
        } catch (err) {
            if (err.response && err.response.data.errors) {
                errors.value = err.response.data.errors
            }
        }
    }

    // Update category
    const updateCategory = async (id, formData) => {
        errors.value = null
        try {
            await instance.post(`categories/${id}?_method=PUT`, formData) // if using multipart
        } catch (err) {
            if (err.response && err.response.data.errors) {
                errors.value = err.response.data.errors
            }
        }
    }

    // Delete category
    const deleteCategory = async (id) => {
        try {
            await instance.delete(`categories/${id}`)
        } catch (err) {
            console.error(err)
        }
    }

    return {
        categories,
        category,
        errors,
        getCategories,
        getCategory,
        createCategory,
        updateCategory,
        deleteCategory,loading
    }
}
