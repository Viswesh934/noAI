import kafka from '#kafka'
import { randomUUID } from "node:crypto"

const producer = kafka.producer();

await producer.connect();

for(let i=1; i<=5; i++){
    const result = await producer.send({
        topic: "notification.events",
        messages: [{
            key: String(i),
            value: JSON.stringify({
                id: randomUUID(),
                userId: i,
                message: `Notification ${i}`                
            })
        }]
    })
    console.log("Published:", result)
}

await producer.disconnect()