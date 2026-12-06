import redis from '../redis.js'
import {getFromDb} from '../db.js'

async function getUserKey(key){
    const cached= await redis.get(key)

    if (cached!=null){
        console.log("cache hit")
        return JSON.parse(cached)
    }

    console.log("cache miss")

    const data = await getFromDb(key)

    if(data!=null){
        await redis.set(key, JSON.stringify(data),{
            EX:60
        })
    }
    
    return data
}

console.log(await getUserKey("user:1"))
console.log(await getUserKey("user:1"))

await redis.quit()
