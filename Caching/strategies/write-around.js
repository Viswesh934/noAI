import redis from '../redis.js'
import {writeToDB} from '../db.js'

async function writeAround(key,value){
    await writeToDB(key,value)

    await redis.del(key)

    console.log("Data updated and cache invalidated")
}

await writeAround("user:1",{
    id: 1,
    name: "sam"
})

await redis.quit()