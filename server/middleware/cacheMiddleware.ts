import { Request, Response, NextFunction } from "express";
import { redisClient } from "../utils/redis";
import { cachableRequest } from "../types/types";

/**
 * A function that takes the incoming key if present, and searches for it
 * in the cache. If present, then it returns the cached data. Otherwise, it 
 * continues to the next function.
 * @param customKey - A custom key string to search for.
 * @returns Cached data if found.
 */
export const checkCache = (customKey?: (req: Request) => string) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const key = customKey ? customKey(req) : `${req.originalUrl}`;

        try {
            const cachedData = await redisClient.get(key);

            // If data found in cache return that
            if (cachedData) {
                res.json(JSON.parse(cachedData));
                return;
            }

            // Otherwise add the key to the request and continue on
            (req as cachableRequest).cacheKey = key;
            next();
        }
        catch (error) {
            console.error("An error occurred while checking cache", error);
            next();
        }
    }
};

/**
 * Takes in information required and sets the cache to the associated cache key.
 * @param cacheKey - The cache key to save the data under.
 * @param ttl - The time to expiration of the key.
 * @param data - The data to be saved.
 */
export const setCache = async <T>(cacheKey: string, ttl: number, data: T) => {
    try {
        await redisClient.setEx(cacheKey, ttl, JSON.stringify(data));
    }
    catch (error) {
        console.error("An error occurred while setting cache", error);
    }
};

/**
 * Removes the keys associated with thte passed in patterns.
 * @param cachePattern - The pattern of keys to be deleted.
 */
export const invalidateCache = async (cachePattern: string[]) => {
    try {
        // Go through each pattern and delete all of the keys if present
        for (const pattern of cachePattern) {
            const keys = await redisClient.keys(pattern);
            if (keys.length > 0) {
                await redisClient.del(keys);
            } 
        }
    }
    catch (error) {
        console.error("An error occurred while invalidating the cache", error);
    }
};