import kafka from "#kafka"

import {randomUUID} from "node:crypto"

const producer= kafka.producer()

await producer.connect()

await producer.send({
    topic: "notifications.jobs",
    messages: [{
        key: "user-1",
        value: JSON.stringify({
            id: randomUUID(),
            email: "invalid email",
            message: "Welcome!"
        })
    }]

});


await producer.disconnect()

