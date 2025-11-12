import instance from "@/composable/instance";
import { onMounted, ref } from "vue";

const loading = ref(false);
const orders = ref([]);
const errors = ref();

// const  = ref();
export function useOrder(){
    const getOrders = async () => {
        try{
            loading.value = true
            const res = await instance.get("orders");
            orders.value = res.data.data
        }catch(err){
            console.log(err);
        }finally{
            loading.value = false
        }
    }
    onMounted(()=>{
        getOrders();
    })

    const showOrderItems = ()=>{
        
    }
    return {
        getOrders, orders, loading, errors, showOrderItems
    }
}