import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import * as readline from 'readline';

// Load proto file
const packageDef = protoLoader.loadSync("areacalculator.proto", {});
const areaProto = grpc.loadPackageDefinition(packageDef).areacalculator;

// Membuat client
const client = new areaProto.AreaCalculator(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
  console.log('gRPC Area Calculator - Client Interaktif');

  while (true) {
    console.log('\nPilih bangun datar:');
    console.log('1. Persegi');
    console.log('2. Persegi Panjang');
    console.log('3. Segitiga');
    console.log('4. Lingkaran');
    console.log('5. Keluar');

    const choice = await question('\nMasukkan pilihan (1-5): ');

    if (choice === '5') {
      console.log('\nTerima kasih! Program selesai.');
      rl.close();
      break;
    }

    try {
      switch (choice) {
        case '1': {
          const side = parseFloat(await question('Masukkan panjang sisi: '));
          client.CalculateSquare({ side }, (error, response) => {
            if (error) {
              console.error('Error:', error.message);
            } else {
              console.log(`\nHasil: Luas ${response.shape} = ${response.area}`);
            }
          });
          break;
        }

        case '2': {
          const length = parseFloat(await question('Masukkan panjang: '));
          const width = parseFloat(await question('Masukkan lebar: '));
          client.CalculateRectangle({ length, width }, (error, response) => {
            if (error) {
              console.error('Error:', error.message);
            } else {
              console.log(`\nHasil: Luas ${response.shape} = ${response.area}`);
            }
          });
          break;
        }

        case '3': {
          const base = parseFloat(await question('Masukkan alas: '));
          const height = parseFloat(await question('Masukkan tinggi: '));
          client.CalculateTriangle({ base, height }, (error, response) => {
            if (error) {
              console.error('Error:', error.message);
            } else {
              console.log(`\nHasil: Luas ${response.shape} = ${response.area}`);
            }
          });
          break;
        }

        case '4': {
          const radius = parseFloat(await question('Masukkan jari-jari: '));
          client.CalculateCircle({ radius }, (error, response) => {
            if (error) {
              console.error('Error:', error.message);
            } else {
              console.log(`\nHasil: Luas ${response.shape} = ${response.area.toFixed(2)}`);
            }
          });
          break;
        }

        default:
          console.log('\nPilihan tidak valid! Silakan pilih 1-5.');
      }

      await new Promise(resolve => setTimeout(resolve, 100));

    } catch (error) {
      console.error('\nTerjadi kesalahan:', error.message);
    }
  }
}

main();
