import {createClient} from 'redis'

const redis = createClient()

redis.on("error", console.error)

await redis.connect()

export default redis