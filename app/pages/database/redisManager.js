const Redis = require('ioredis');

let redis;

async function redisConnect() {
    if (!redis) {
        redis = new Redis.Cluster([
            {
                host: '10.1.1.62',
                port: 6379
            },
            {
                host: '10.1.1.56',
                port: 6379
            },
            {
                host: '10.1.1.57',
                port: 6379
            }
        ]);
    }

    return redis;
}

module.exports = { redisConnect };
