import kafka from "#kafka";


const consumer= kafka.consumer({
    groupId: "dlq-inspector"
})

await consumer.connect()

await consumer.subscribe({
    topic: "notifications.dlq",
    fromBeginning: true
})

await consumer.run({
    eachMessage: async ({message})=>{
        console.log("Failed notification:",
            JSON.parse(message.value.toString())
        )
    }
})