import { parentPort, workerData } from 'worker_threads';

// Fungsi untuk menghitung luas
function calculateArea(bentuk, params) {
  switch (bentuk.toLowerCase()) {
    case 'persegi': {
      const sisi = params.sisi;
      return {
        bentuk: 'Persegi',
        params: { sisi },
        luas: sisi * sisi
      };
    }

    case 'persegi panjang':
    case 'persegipanjang': {
      const { panjang, lebar } = params;
      return {
        bentuk: 'Persegi Panjang',
        params: { panjang, lebar },
        luas: panjang * lebar
      };
    }

    case 'segitiga': {
      const { alas, tinggi } = params;
      return {
        bentuk: 'Segitiga',
        params: { alas, tinggi },
        luas: (alas * tinggi) / 2
      };
    }

    case 'lingkaran': {
      const { jari_jari } = params;
      return {
        bentuk: 'Lingkaran',
        params: { jari_jari },
        luas: Math.PI * jari_jari * jari_jari
      };
    }

    default:
      throw new Error(`Bentuk '${bentuk}' tidak dikenali`);
  }
}

// Proses data dari parent thread
try {
  const { bentuk, params } = workerData;
  
  if (!bentuk || !params) {
    throw new Error('Data tidak valid: bentuk dan params harus ada');
  }

  const result = calculateArea(bentuk, params);
  parentPort.postMessage(result);

} catch (error) {
  parentPort.postMessage({
    error: true,
    message: error.message
  });
}
