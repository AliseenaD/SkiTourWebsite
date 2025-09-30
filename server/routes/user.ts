import { checkCache, invalidateCache, setCache } from "../middleware/cacheMiddleware";
import { requireAuth } from "../middleware/requireAuth";
import { cachableRequest, PaginatedResponse, User, UserUpload } from "../types/types";
import express, { Request, Response } from "express";
import { CACHE_TTL } from "../utils/redis";
import { createUser, followUser, getLoggedInUser, getUser, getUserBucketList, getUserFollowers, getUserFollowing, getUserLikes, getUserReviews, removeFollows } from "../database_functions/userFunctions";
import { Follows } from "../generated/prisma";

const router = express.Router();

/**
 * POST request to create a new account. Requires auth. Provides 201 status and delivers the account
 * upon successful creation, otherwise throws an internal server error.
 */
router.post("/", requireAuth, async (req: Request, res: Response) => {
    // Obtain information
    const auth0Id = req.auth?.payload.sub!;
    const email = req.auth?.payload['https://api.skitour/email'] as string;
    const { name, skierType, skierLevel, hometown, profilePhoto, backgroundImage } = req.body;
    const newUser: UserUpload = {
        auth0Id,
        name,
        email,
        skierType,
        skierLevel,
        hometown,
        profilePhoto,
        backgroundImage
    };
    try {
        // Now upload the new user
        const user = await createUser(newUser);
        res.status(201).json(user);
    }
    catch (error) {
        if (error instanceof Error && error.message === "User already exists") {
            res.status(409).json({ error: "User already exists" });
        }
        else {
            res.status(500).json({ error: "Internal server error" });
        }
    }
});

/**
 * GET function that retrieves a user based on the Auth0ID provided in the auth payload.
 * Meant to determine a user already exists within the database or needs to create an account upon 
 * logging in / sigining up using Auth0. Will return a 200 response whether or not the response is null,
 * as a null response will be used to signify that an account must be created. 500 response if error.
 */
router.get('/', requireAuth, async (req: Request, res: Response) => {
    const authId = req.auth?.payload.sub;
    try {
        const response = await getLoggedInUser(authId!);
        res.status(200).json(response || {});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" })
    }
});

/**
 * GET function that fetches a user based on auth0ID. If the user is not logged in,
 * simply returns the user found based on the user. Otherwise, it will return the user 
 * with the isUser=true if user is self or will determine if the passed in user is being followed
 * and is following the logged in user. If no user found, 404 is returned.
 */
router.get('/:userId', async (req: Request, res: Response) => {
    try {
        // Check to see if the authid in response and find user
        const userAuthId = req.auth?.payload.sub;
        const userId = parseInt(req.params.userId);
        const user = await getUser(userAuthId, userId);
        
        // Do type checking
        if (isNaN(userId)) {
            res.status(400).json({ error: "Bad input" });
            return
        }

        // If no user, then provide error
        if (!user) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        // Create a return user object and send that back
        const userResponse: User = {
            id: user.id,
            auth0Id: user.auth0Id,
            name: user.name,
            skierType: user.skierType || '',
            skierLevel: user.skierLevel || '',
            picture: user.picture || '',
            hometown: user.hometown || '',
            background: user.background || '',
            numReviews: user._count.reviews,
            numFollowers: user._count.followers,
            numFollowing: user._count.following,
            isUser: userAuthId === user.auth0Id,
            isFollowing: userAuthId ? (user.followers.length > 0) : undefined,
            isFollowed: userAuthId ? (user.following.length > 0) : undefined
        };

        res.status(200).json(userResponse);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" })
    }
});

/**
 * GET function that gets all of a user's reviews based on AuthID. Returns paginated response
 * of reviews if user is found, otherwise 404 error.
 */
router.get('/:userId/reviews', checkCache(), async (req: cachableRequest, res: Response) => {
    try {
        const userId = parseInt(req.params.userId);
        const limit = parseInt(req.query.limit as string ) || 5;
        const cursor = parseInt(req.query.cursor as string);

        // Do type checking
        if (isNaN(userId)) {
            res.status(400).json({ error: "Bad input" });
            return;
        }

        // Get response and store in cache
        const response: PaginatedResponse | null = await getUserReviews(userId, limit, cursor);

        if (!response) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        // Set cache
        if (req.cacheKey) {
            setCache(req.cacheKey, CACHE_TTL.REVIEWS, response);
        }

        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

/**
 * GET function that gets all of a user's likes based on AuthID. Returns paginated response
 * of reviews if user is found, otherwise 404 error.
 */
router.get('/:userId/likes', checkCache(), async (req: cachableRequest, res: Response) => {
    try {
        const userId = parseInt(req.params.userId);
        const limit = parseInt(req.query.limit as string ) || 5;
        const cursor = parseInt(req.query.cursor as string);

        // Do type checking
        if (isNaN(userId)) {
            res.status(400).json({ error: "Bad input" });
            return;
        }

        // Get response and store in cache
        const response: PaginatedResponse | null = await getUserLikes(userId, limit, cursor);

        if (!response) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        // Set cache
        if (req.cacheKey) {
            setCache(req.cacheKey, CACHE_TTL.REVIEWS, response);
        }

        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

/**
 * GET function that gets all of the accounts that follow a specified user based on 
 * AuthID. Returns a paginated response of accounts if the user is found, otherwise provides
 * a 404 error.
 */
router.get('/:userId/followers', checkCache(), async (req: cachableRequest, res: Response) => {
    try {
        const userId = parseInt(req.params.userId);
        const limit = parseInt(req.query.limit as string ) || 5;
        const cursor = parseInt(req.query.cursor as string);

        // Do type checking
        if (isNaN(userId)) {
            res.status(400).json({ error: "Bad input" });
            return;
        }
        
        // Get response and store in cache
        const response: PaginatedResponse | null = await getUserFollowers(userId, limit, cursor);

        if (!response) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        // Set cache
        if (req.cacheKey) {
            setCache(req.cacheKey, CACHE_TTL.REVIEWS, response);
        }

        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

/**
 * GET function that gets all of the accounts that a specified user is following based on 
 * AuthID. Returns a paginated response of accounts if the user is found, otherwise provides
 * a 404 error.
 */
router.get('/:userId/following', checkCache(), async (req: cachableRequest, res: Response) => {
    try {
        const userId = parseInt(req.params.userId);
        const limit = parseInt(req.query.limit as string ) || 5;
        const cursor = parseInt(req.query.cursor as string);

        // Do type checking
        if (isNaN(userId)) {
            res.status(400).json({ error: "Bad input" });
            return;
        }

        // Get response and store in cache
        const response: PaginatedResponse | null = await getUserFollowing(userId, limit, cursor);

        if (!response) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        // Set cache
        if (req.cacheKey) {
            setCache(req.cacheKey, CACHE_TTL.REVIEWS, response);
        }

        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

/**
 * GET function that getes all of a user's bucketlist mountains in a paginated fashion.
 * Returns a paginated response, otherwise provides a 404 error if no account found. Requires Auth to
 * work.
 */
router.get('/buckelist', checkCache(), requireAuth, async (req: cachableRequest, res: Response) => {
    try {
        const authId = req.auth?.payload.sub;
        const limit = parseInt(req.query.limit as string ) || 10;
        const cursor = parseInt(req.query.cursor as string);
        const region = req.query.region as string;
        const sortBy = req.query.sortBy as string;

        // Get the response
        const response: PaginatedResponse | null = await getUserBucketList(authId!, region, sortBy, limit, cursor);

        if (!response) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        if (req.cacheKey) {
            setCache(req.cacheKey, CACHE_TTL.REVIEWS, response);
        }

        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

/**
 * POST method that creates a new follows relation between the user that is logged in and 
 * the passed in AuthId of the other account. Ensures that the accounts are not the same.
 * 204 Status if successful creation of the follows relation, otherwise creates a 500 error or a 
 * 400 error (if the accounts are the same).
 */
router.post('/follows', requireAuth, async (req: Request, res: Response) => {
    try {
        const { followerId, followedId } = req.body;

        // Type check the ids
        if (isNaN(followedId) || isNaN(followerId)) {
            res.status(400).json({ error: "Bad input" });
            return;
        }

        // Ensure followedAuth not the same as followsAuth
        if (followedId === followerId) {
            res.status(400).json({ error: "Both accounts cannot be the same" });
            return;
        }

        // Get the follows relation
        const response: Follows = await followUser(followerId, followedId);

        // Reset the user's follow cache
        invalidateCache([`/user/${followerId}/following`, `/user/${followedId}/followers`]);

        res.status(204).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    } 
});

/**
 * DELETE method that removes a follows relation between the user that is logged in and 
 * the passed in AuthId of the other account. Ensures that the accounts are not the same.
 * 204 Status if successful creation of the follows relation, otherwise creates a 500 error or a 
 * 400 error (if the accounts are the same).
 */
router.delete('/follows', requireAuth, async (req: Request, res: Response) => {
    try {
        const { followerId, followedId } = req.body;

        // Type check the ids
        if (isNaN(followedId) || isNaN(followerId)) {
            res.status(400).json({ error: "Bad input" });
            return;
        }

        // Ensure followedAuth not the same as followsAuth
        if (followerId === followedId) {
            res.status(400).json({ error: "Both accounts cannot be the same" });
            return;
        }

        // Get the follows relation
        const response: Follows = await removeFollows(followerId, followedId);

        // Reset the user's follow cache
        invalidateCache([`/user/${followerId}/following`, `/user/${followedId}/followers`]);

        res.status(204).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    } 
});

export default router;