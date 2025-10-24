import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

const packageDef = protoLoader.loadSync("areacalculator.proto", {});
const areaProto = grpc.loadPackageDefinition(packageDef).areacalculator;

function calculateSquare(call, callback) {
  const side = call.request.side;
  const area = side * side;
  
  callback(null, {
    area: area,
    shape: 'Persegi'
  });
}

function calculateRectangle(call, callback) {
  const length = call.request.length;
  const width = call.request.width;
  const area = length * width;
  
  callback(null, {
    area: area,
    shape: 'Persegi Panjang'
  });
}

function calculateTriangle(call, callback) {
  const base = call.request.base;
  const height = call.request.height;
  const area = (base * height) / 2;
  
  callback(null, {
    area: area,
    shape: 'Segitiga'
  });
}

function calculateCircle(call, callback) {
  const radius = call.request.radius;
  const area = Math.PI * radius * radius;
  
  callback(null, {
    area: area,
    shape: 'Lingkaran'
  });
}

function main() {
  const server = new grpc.Server();
  
  server.addService(areaProto.AreaCalculator.service, {
    CalculateSquare: calculateSquare,
    CalculateRectangle: calculateRectangle,
    CalculateTriangle: calculateTriangle,
    CalculateCircle: calculateCircle
  });
  
  const serverAddress = 'localhost:50051';
  server.bindAsync(
    serverAddress,
    grpc.ServerCredentials.createInsecure(),
    (error, port) => {
      if (error) {
        console.error('Error starting server:', error);
        return;
      }
      console.log(`Server gRPC berjalan di ${serverAddress}`);
      console.log('Tekan Ctrl+C untuk menghentikan server');
    }
  );
}

main();
