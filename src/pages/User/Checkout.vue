<template>
  <div class="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
    <h2 class="text-lg font-semibold mb-4 text-center">Pembayaran Midtrans</h2>

    <button @click="payNow" :disabled="loading || !scriptLoaded"
      class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition">
      {{ loading ? "Memuat..." : "Bayar Sekarang" }}
    </button>
  </div>
</template>

<script setup>
import instance from '@/composable/instance';
import router from '@/router/Index';
import { onMounted, ref } from 'vue';
import { useCart } from '@/composable/User/useCart';

const { carts } = useCart()

onMounted(() => {
  if (!carts.value || carts.value.length === 0) {
    router.push('/user/cart') // redirect kalau cart kosong
  }
})


const clientKey = ref(null);
const scriptLoaded = ref(false);
const loading = ref(false);

const getClientKey = async () => {
  try {
    const res = await instance.get('/client-key');
    clientKey.value = res.data.CLIENT_KEY;
  } catch (err) {
    console.error('Gagal mengambil client key:', err);
  }
};

const loadSnapScript = async () => {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
    script.setAttribute('data-client-key', clientKey.value);

    script.onload = () => {
      scriptLoaded.value = true;
      resolve();
    };

    script.onerror = () => {
      reject(new Error('Gagal memuat script Snap.js'));
    };

    document.body.appendChild(script);
  });
};

onMounted(async () => {
  await getClientKey();
  if (clientKey.value) {
    await loadSnapScript();
  }
});

let paymentHandled = false;

async function payNow() {
  if (!scriptLoaded.value) return;

  loading.value = true;
  try {
    const res = await instance.post('/checkout');
    const snapToken = res.data.token;

    window.snap.pay(snapToken, {
      onSuccess(result) {
        if (paymentHandled) return;
        paymentHandled = true;

        alert('Pembayaran berhasil!');

        // kasih delay sedikit
        setTimeout(() => {
          router.push('/user/fieldlist');
        }, 200); // 0.2 detik
      },
      onPending(result) {
        if (paymentHandled) return;
        paymentHandled = true;

        alert('Menunggu pembayaran...');
        console.log(result);
      },
      onError(result) {
        if (paymentHandled) return;
        paymentHandled = true;

        alert('Pembayaran gagal!');
        console.error(result);
      },
      onClose() {
        if (paymentHandled) return;
        paymentHandled = true;

        alert('Popup ditutup tanpa menyelesaikan pembayaran.');
      }
    });
  } catch (error) {
    console.error('Gagal mengambil token:', error);
    alert('Terjadi kesalahan saat memproses pembayaran.');
  } finally {
    loading.value = false;
  }
}

</script>