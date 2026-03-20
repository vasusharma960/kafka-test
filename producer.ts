import { Kafka, logLevel } from "kafkajs";

const kafka = new Kafka({
  logLevel: logLevel.DEBUG,
  brokers: [`kafka:9092`],
  clientId: 'producer',
});

const topic = 'topic1';
const producer = kafka.producer();

await producer.connect();

const random = () => Math.floor(Math.random() * 100);

const sendMessage = () => {
    const randomNum = random();
    return producer.send({
        topic,
        messages: [{ 
            partition: randomNum % 2,
            key: `${randomNum}`, 
            value: `${randomNum} - ${new Date().toISOString()}`
        }],
    });
}

const run = async () => {
  await producer.connect()
  setInterval(sendMessage, 3000)
};

await run();