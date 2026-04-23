const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

// Load the protobuf definition
const service1Defination = protoLoader.loadSync(
    path.join(__dirname, 'proto/proto1.proto'),
    {keepCase: true,
        longs: String,
        enums: String,
    }
)

const service1Proto = grpc.loadPackageDefinition(service1Defination).Service1;
console.log(service1Proto);

const server = new grpc.Server();

// Implement the service methods
server.addService(service1Proto.service, {
    GetMessage: (call, callback) => {
        const {first_name} = call.request;
        callback(null, { res_message: `Hello, ${first_name}!`});
    }
});

const PORT = 50051;
server.bindAsync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), () => {
    console.log(`Service1 is running on port ${PORT}`);
});
