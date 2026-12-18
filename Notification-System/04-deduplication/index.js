import redis from '#redis'

async function sendNotification(notification){
    const key= `notification:dedup:${notification.id}`

    const acquired= await redis.set(key, "processing", {
        NX: true,
        EX: 60
    })

    if(!acquired){
        console.log("Duplicate skipped:", notification.id)
        return
    }
    console.log("sending Notification", notification.message)
}


const notification={
    id: "event-101",
    userId: 1,
    message: "your order has been shipped"
}

await Promise.all([
    sendNotification(notification),
    sendNotification(notification),
    sendNotification(notification)
])

await redis.quit()

