import kafka from '#kafka'


const TOPIC = 'seat-bookings'

const producer= kafka.producer()
const consumer= kafka.consumer({groupId: 'booking-lock-group'});

async function run(){
    await producer.connect();
    await consumer.connect();

    await consumer.subscribe({topic: TOPIC, fromBeginning:false})

    // Consumer processes messages for a given partition strictly one by one

    await consumer.run({
        eachMessage: async({partition, message}) =>{
            const payload = JSON.parse(message.value.toString());
            console.log(`[Partition ${partition}] Processing ${payload.user} for ${message.key.toString()}`);
            await new Promise((r) => setTimeout(r,1000))
            console.log(`[Partition ${partition}] Done ${payload.user}`);
        }
    })

    // Two users racing for seat-42 -> same key = same partition = serialized

    await producer.send({
        topic: TOPIC,
        messages:[
            {key: 'seat-42', value: JSON.stringify({user: 'Alice'})},
            {key: 'seat-42', value: JSON.stringify({user: 'Bob'})},
            {key: 'seat-99', value: JSON.stringify({user: 'charlie'})},
        ]
    })
}

run().catch(console.error)


