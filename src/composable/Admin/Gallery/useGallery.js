import instance from "@/composable/instance";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";


const galleries = ref([]);
const loading = ref(false)
const name = ref("");
const image = ref(null); // pakai null biar lebih jelas file tunggal
const error = ref(null);

export function useGallery() {
    const router = useRouter();
    const url = import.meta.env.VITE_IMAGE_URL;

    const handleFileUpload = (e) => {
        image.value = e.target.files[0]; // ambil file pertama
    };

    const getGalleries = async () => {
        try {
            loading.value = true;
            const res = await instance.get("galleries");
            galleries.value = res.data.data;
        } catch (err) {
            console.error(err);
        }finally{
            loading.value = false;
        }
    };

    const getFullImage = (imagePath) => {
        return url + imagePath;
    };

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append("name", name.value);
        if (image.value) {
            formData.append("image", image.value);
        }

        await createGallery(formData);
    };

    const handleEdit = async (id) => {
        const formEdit = new FormData();
        formEdit.append('name', name.value);
        if(image.value){
            formEdit.append('image', image.value);
        }
        await updateGallery(formEdit, id);
    }

    const handleDelete = async (id) =>{
        await instance.delete(`galleries/${id}`);

        await getGalleries();
    }

    const updateGallery = async (formEdit, id) => {
        await instance.post(`galleries/${id}?_method=PUT`,formEdit);
        alert("success");
        await getGalleries();
        return router.push("/admin/galleries");
    }
    const createGallery = async (formData) => {
        try {
            await instance.post("galleries", formData);
            alert("success");
            
            await getGalleries(); // refresh data setelah create
            return router.push('/admin/galleries')
        } catch (err) {
            console.error(err.response?.data || err);
            error.value = err.response?.data?.errors || "Upload failed";
        }
    };

    onMounted(() => {
        getGalleries();
    });

    return {
        loading,
        getGalleries,
        createGallery,
        name,
        image,
        galleries,
        getFullImage,
        handleFileUpload,
        handleSubmit,
        error,
        handleEdit,
        handleDelete
    };
}