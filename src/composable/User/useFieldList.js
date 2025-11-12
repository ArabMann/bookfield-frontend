import { onMounted, ref } from 'vue'
import instance from '@/composable/instance'
import { useRoute } from 'vue-router'

const fields = ref([])
const field = ref(null)
const loading = ref(false)
const error = ref(null)
const tanggal = ref()
const waktu = ref();

export function useFieldList() {
    const route = useRoute();
    const url = import.meta.env.VITE_IMAGE_URL

    const sekarang = new Date()
    const tahun = sekarang.getFullYear()
    const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
    const hari = String(sekarang.getDate()).padStart(2, '0')
    tanggal.value = `${tahun}-${bulan}-${hari}`
    const jam = sekarang.getHours()
    const menit = String(sekarang.getMinutes()).padStart(2, '0');
    const detik = sekarang.getSeconds();
    const waktu = `${jam}:${menit}:${detik}`;

    // console.log('Tanggal hari ini:', tanggal.value)

    const getFields = async () => {
        loading.value = true
        try {
            const res = await instance.get('fields')
            fields.value = res.data.data

        } catch (err) {
            console.error(err)
            error.value = err
        } finally {
            loading.value = false
        }
    }

    const getField = async (slug) => {
        loading.value = true
        try {
            const res = await instance.get(`fields/${slug}`)
            field.value = res.data.data
        } catch (err) {
            console.error(err)
            error.value = err
        } finally {
            loading.value = false
        }
    }

    const getFullUrl = (path) => url + path

    onMounted(() => {
        getFields();
    })

    return {
        fields,
        field,
        loading,
        error,
        tanggal, 
        waktu,
        getFields,
        getField,
        getFullUrl,
    }
}
