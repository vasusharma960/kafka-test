import { Kafka } from 'kafkajs'

const kafka = new Kafka({ brokers: ['kafka:9092'] })
const admin = kafka.admin();

await admin.connect();
console.log("admin connected");

const topicResponse = await admin.createTopics({
    topics: [{
        topic: "topic1",
        numPartitions: 2,
        replicationFactor: 1
    }],
});
console.log("topic created " + topicResponse);

const topics = await admin.listTopics();
console.log(topics)

// await admin.deleteTopics({
//     topics,
// });

await admin.disconnect();
console.log("admin disconnected");