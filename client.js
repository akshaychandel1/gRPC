const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');


const service1Defination = protoLoader.loadSync(
    path.join(__dirname, 'proto/proto1.proto'),
    {keepCase: true,
        longs: String,
        enums: String,
    }
)


const service2Defination = protoLoader.loadSync(
    path.join(__dirname, 'proto/proto2.proto'),
    {keepCase: true,
        longs: String,
        enums: String,
    }
)

const service1Proto = grpc.loadPackageDefinition(service1Defination).Service1;
console.log(service1Proto);

const service2Proto = grpc.loadPackageDefinition(service2Defination).Service2;
console.log(service2Proto);

const Service1Client = new service1Proto('localhost:50051', grpc.credentials.createInsecure());
const Service2Client = new service2Proto('localhost:50052', grpc.credentials.createInsecure());


Service1Client.GetMessage({first_name: 'Akshay'}, (err, response) => {
    if (err) {
        console.error('Error calling Service1:', err);
    } else {
        console.log('Response from Service1:', response.res_message);
    }
});


Service2Client.GetData({id : 123}, (err, response) => {
    if (err) {
        console.error('Error calling Service2:', err);
    } else console.log('Response from Service2:', response.data);                       

    });