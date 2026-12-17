import redis from '#redis'

for (let i=1; i<=5; i++){
    await redis.publish(
        "notification:events",
        JSON.stringify({
            userID: i,
            message: `Hello ${i}`
        })
    )
}

await redis.quit();