import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

const packageDef = protoLoader.loadSync("areacalculator.proto", {});
const areaProto = grpc.loadPackageDefinition(packageDef).areacalculator;

const client = new areaProto.AreaCalculator(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

console.log('='.repeat(50));
console.log('Testing gRPC Area Calculator Service');
console.log('='.repeat(50));

// Test 1: Persegi
console.log('\n1. Menghitung Luas Persegi');
client.CalculateSquare({ side: 5 }, (error, response) => {
  if (error) {
    console.error('Error:', error);
    return;
  }
  console.log(`   Sisi: 5`);
  console.log(`   Hasil: Luas ${response.shape} = ${response.area}`);
  
  // Test 2: Persegi Panjang
  console.log('\n2. Menghitung Luas Persegi Panjang');
  client.CalculateRectangle({ length: 8, width: 4 }, (error, response) => {
    if (error) {
      console.error('Error:', error);
      return;
    }
    console.log(`   Panjang: 8, Lebar: 4`);
    console.log(`   Hasil: Luas ${response.shape} = ${response.area}`);
    
    // Test 3: Segitiga
    console.log('\n3. Menghitung Luas Segitiga');
    client.CalculateTriangle({ base: 10, height: 6 }, (error, response) => {
      if (error) {
        console.error('Error:', error);
        return;
      }
      console.log(`   Alas: 10, Tinggi: 6`);
      console.log(`   Hasil: Luas ${response.shape} = ${response.area}`);
      
      // Test 4: Lingkaran
      console.log('\n4. Menghitung Luas Lingkaran');
      client.CalculateCircle({ radius: 7 }, (error, response) => {
        if (error) {
          console.error('Error:', error);
          return;
        }
        console.log(`   Jari-jari: 7`);
        console.log(`   Hasil: Luas ${response.shape} = ${response.area.toFixed(2)}`);
        
        console.log('\nTesting selesai!');
      });
    });
  });
});
