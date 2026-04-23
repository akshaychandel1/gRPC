const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

// Load proto file
const packageDefinition = protoLoader.loadSync(
    path.join(__dirname, 'proto/proto2.proto'),
    {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
    }
);

// Load service
const service2Proto = grpc.loadPackageDefinition(packageDefinition).Service2;

// Create server
const server = new grpc.Server();

// Implement service methods (MUST match proto exactly)
server.addService(service2Proto.service, {
    GetData: (call, callback) => {
        const { id } = call.request;

        console.log('Received request in Service2:', id);

        callback(null, {
            data: `Data for id ${id}`
        });
    }
});

// Start server
const PORT = 50052;

server.bindAsync(
    `0.0.0.0:${PORT}`,
    grpc.ServerCredentials.createInsecure(),
    (err, port) => {
        if (err) {
            console.error('Server binding error:', err);
            return;
        }
        console.log(service2Proto);
         console.log(`Service2 is running on port ${PORT}`);
    }
);