import express from 'express';
import { Worker } from 'worker_threads';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());

// Fungsi untuk menjalankan worker
function runWorker(workerData) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(join(__dirname, 'geometryWorker.js'), {
      workerData
    });
    
    worker.on('message', resolve);
    worker.on('error', reject);
    worker.on('exit', (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });
  });
}

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Geometry Calculator API',
    endpoint: 'POST /geometry',
    example: [
      {
        bentuk: 'persegi',
        params: { sisi: 5 }
      }
    ]
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'Geometry Calculator API',
    endpoint: 'POST /geometry',
    example: [
      {
        bentuk: 'persegi',
        params: { sisi: 5 }
      }
    ]
  });
});

// GET endpoint untuk info
app.get('/geometry', (req, res) => {
  res.json({
    message: 'Gunakan POST request untuk menghitung luas',
    method: 'POST',
    endpoint: '/geometry',
    example_body: [
      { bentuk: 'persegi', params: { sisi: 5 } },
      { bentuk: 'persegi panjang', params: { panjang: 8, lebar: 4 } },
      { bentuk: 'segitiga', params: { alas: 10, tinggi: 6 } },
      { bentuk: 'lingkaran', params: { jari_jari: 7 } }
    ]
  });
});

app.post('/geometry', async (req, res) => {
  try {
    const shapes = req.body;
    
    // Validasi input
    if (!Array.isArray(shapes)) {
      return res.status(400).json({
        error: 'Request body harus berupa array'
      });
    }

    // Proses setiap bentuk menggunakan worker
    const promises = shapes.map(shape => runWorker(shape));
    const results = await Promise.all(promises);

    res.json({
      success: true,
      results: results
    });

  } catch (error) {
    res.status(500).json({
      error: 'Terjadi kesalahan',
      message: error.message
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server Express berjalan di http://localhost:${PORT}`);
  console.log(`Endpoint: POST /geometry`);
});
