import { onMounted, ref } from "vue";
import instance from "../instance";

const galleries = ref([]);
const loading = ref(false);
const error = ref(null);

export function useGallery() {
    const url = import.meta.env.VITE_IMAGE_URL

    const getGalleries = async () => {
        loading.value = true;

        try {
            const res = await instance.get("galleries");
            galleries.value = res.data.data;
        } catch (err) {
            console.error(err);
            error.value = err
        } finally {
            loading.value = false
        }
    }

    const getFullUrl = (path) => {
        return url + path;
    }

    onMounted(() => {
        getGalleries()
    })

    return {
        loading, getGalleries, getFullUrl, galleries
    }
}