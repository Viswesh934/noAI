import redis from "../redis.js";
import { writeToDB } from "../db.js";

const pendingWrites= new Map()

async function writeBack(key,value){
    await redis.set(key, JSON.stringify(value))

    pendingWrites.set(key, value)

    console.log("Write acknowledged")
}

async function flush(){
    for (const [key,value] of pendingWrites){
        await writeToDB(key,value)

        if(pendingWrites.get(key)==value){
            pendingWrites.delete(key)
        }
    }
}

await writeBack("user:1",{
    id: 1,
    name: "sam"
})

await writeBack("user:1",{
    id: 1,
    name: "alex"
})

setTimeout(async()=>{
    await flush();
    await redis.quit();
},5000)