import redis from '../redis.js'
import {writeToDB} from '../db.js'


async function writeThrough(key, value){
    await writeToDB(key,value)

    await redis.set(key, JSON.stringify(value),{
        EX: 60
    })

    console.log("DataBase and cache updated")
}

await writeThrough("user:1",{
    id: 1,
    name: "Alex"
})

await redis.quit()