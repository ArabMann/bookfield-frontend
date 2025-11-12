import instance from "../instance";
import { useFieldList } from "./useFieldList";
import { onMounted, ref } from "vue";

const carts = ref([]);
const totalAmount = ref(null)
const loading = ref(false)
const error = ref(null)
const selectedDayId = ref(null)

export function useCart() {
    const {field} = useFieldList();
    const url = import.meta.env.VITE_IMAGE_URL;

    const toggleDay = (id) => {
        selectedDayId.value = selectedDayId.value === id ? null : id
    }

    const getCarts = async () => {
        loading.value = true;
        try {
            const res = await instance.get("carts");
            carts.value = res.data.data;
            totalAmount.value = res.data.total_amount;
        } catch (err) {
            console.error(err)
            error.value = err
        } finally {
            loading.value = false
        }
    }

    function handleCartToggle(day, schedule) {
        console.log(`ini data dari handleCartToggle ${carts.value}`);
        const cart = carts.value.find((c) => c.schedule.id === schedule.id)
        if (cart) {
            removeToCart(cart.id)
        } else {
            addToCart(day, schedule)
        }
    }

    function isInCart(scheduleId) {
        return carts.value.some((c) => c.schedule.id === scheduleId)
    }

    const removeToCart = async (id) => {
        const res = await instance.delete(`/carts/${id}`)
        await getCarts()
        // alert(res.data.message || 'Data Cart berhasil dihapus')
    }

    const addToCart = async (day, schedule) => {
        try {
            const payload = {
                schedule_id: schedule.id,
                day_id: day.id,
                field_id: field.value.id
            }
            const res = await instance.post('/carts', payload)
            await getCarts();

        } catch (err) {
            console.error(err)
        }
    }

    const getFullUrl = (path) => url + path;

    onMounted(()=>{
        getCarts()
    })
    return {
        carts, getCarts, getFullUrl, totalAmount, selectedDayId, isInCart, handleCartToggle, toggleDay
    }
}