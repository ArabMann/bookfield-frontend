import { onMounted, ref } from "vue";
import instance from "../instance";
import { useRouter } from "vue-router";

const schedules = ref([]);
const start = ref(null);
const end = ref(null);
const day_id = ref(null);
const price = ref(null);
const loading = ref(false)

export function useSchedule(){
    const router = useRouter()

    const getSchedules = async ()=> {
        try{
            loading.value = true
            const res = await instance.get("schedules");
            schedules.value = res.data.data
        }catch(err){
            console.log(err);
        }finally{
            loading.value = false
        }
    }

    const handleDeleteSchedule = async (id) =>{
        await deleteSchedule(id);
    }

    const deleteSchedule = async (id) => {
        await instance.delete(`schedules/${id}`)
        await getSchedules();
    }
    const handleSubmitSchedule = async (id) => {
        const formEdit = new FormData();
        formEdit.append("day_id", day_id.value);
        formEdit.append("start", start.value);
        formEdit.append("end", end.value);
        formEdit.append("price", price.value);

        await updateSchedule(id, formEdit);
    }

    const updateSchedule = async (id, formEdit) => {
        await instance.post(`schedules/${id}?_method=PUT`,formEdit)
        alert("success");
        return router.push("/admin/days");
    }

    onMounted(()=>{
        getSchedules();
    })

    return {
        start, end, day_id, handleSubmitSchedule, updateSchedule, price, loading, schedules, handleDeleteSchedule
    }
}