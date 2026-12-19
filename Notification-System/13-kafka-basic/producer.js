import kafka from '#kafka'

const consumer = kafka.consumer({
    groupId: "basic-notification-workers"
});

await consumer.connect()

await consumer.subscribe({
    topic: "notifications.events",
    fromBeginning: true
})

await consumer.run({
    eachMessage: async ({topic, partition, message})=>{
        console.log({
            topic,
            partition,
            offset: message.offset,
            key: message.key.toString(),
            value: JSON.parse(message.value.toString())
        })
    }

})