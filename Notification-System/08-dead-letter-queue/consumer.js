import kafka from "#kafka";

const consumer = kafka.consumer({
    groupId: "notification-workers"
})

const producer= kafka.producer()

await producer.connect()
await consumer.connect()

await consumer.subscribe({
    topic: "notifications.jobs",
    fromBeginning: true
})

await consumer.run({
    eachMessage: async ({topic, partition, message}) =>{
        const job= JSON.parse(message.value.toString())

        try{

            if(!job.email.includes("@")){
                throw new Error("Invalid Email address")
            }

            console.log("Delivered", job.id)

        }
        catch(error){

            await producer.send({
                topic: "notifications.dlq",
                messages:[{
                    key: message.key,
                    value: JSON.stringify({
                        job,
                        reason: error.message,
                        sourceTopic: topic,
                        partition,
                        offset: message.offset,
                        failedAt: Date.now()
                    })
                }]
            })

            console.log("Moved to DLQ:", job.id)

        }
    }
})