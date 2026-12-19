import redis from '#redis'

const SCHEDULE= "notifications:batch:schedule"

while(true){
    const keys= await redis.zRangeByScore(SCHEDULE,0,Date.now())

    for (const key of keys){
        const claimed = await redis.zRem(SCHEDULE,key)

        if(!claimed) continue

        const events= await redis.lRange(key,0,-1)

        await redis.lTrim(key, events.length, -1)

        if (!events.length) continue

        const notifications= events.map(JSON.parse)

        const first= notifications[0]

        const message= notifications.length ==1 ?
        `${first.actor} ${first.action}`:
        `${first.actor} and ${notifications.length-1} others ${first.action}`

        console.log("Delivered", message)
    }
    await new Promise(resolve => setTimeout(resolve,500))
}