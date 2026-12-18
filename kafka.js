import {Kafka} from 'kafkajs'

const kafka= new Kafka({
    clientId: 'notification-system',
    brokers: ["localhost:9092"]
})

export default kafka