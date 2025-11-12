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
        console.log(result);
        router.push('/user/fieldlist');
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
