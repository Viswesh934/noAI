local scheduled = KEYS[1]
local processing = KEYS[2]

local now = tonumber(ARGV[1])
local lease= tonumber(ARGV[2])

local jobs = redis.call(
    "ZRANGEBYSCORE",
    scheduled, "-inf", now,
    "LIMIT", 0, 1
)

if #jobs ==0 then
    return nil
end

local job = jobs[1]

redis.call("ZREM", scheduled, job)

redis.call("ZADD", processing, now+lease, job)

return job