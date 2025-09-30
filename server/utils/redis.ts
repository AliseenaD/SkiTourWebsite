import { createClient } from "redis";

// Create the redis client
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const redisClient = createClient({ url: REDIS_URL });

// Handle any errors
redisClient.on('error', (err) => {
    console.error('Redis error', err);
});

/**
 * A function that connects to the redis client
 */
const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log('Redis connected');
    }
    catch (error) {
        console.error('Error connecting to redis', error);
    }
};

connectRedis();

// Define all of the caches, one for reviews, one for photos, one for mountains
const CACHE_TTL = {
    REVIEWS: 30,
    PHOTOS: 30,
    MOUNTAINS: 60
};

export { redisClient, CACHE_TTL };