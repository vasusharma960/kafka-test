import { Kafka, logLevel } from "kafkajs";

const kafka = new Kafka({
  logLevel: logLevel.INFO,
  brokers: [`kafka:9092`],
  clientId: 'consumer',
});

const topic = 'topic1';
const consumer = kafka.consumer({ groupId: 'group2' });

await consumer.connect();
console.log("consumer connected");

await consumer.subscribe({ topic, fromBeginning: true });

await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
        console.log(`message ${JSON.stringify(message.value?.toString())} from topic: ${topic} partition: ${partition}`);
    }
});