import { checkCache, setCache } from "../middleware/cacheMiddleware";
import { requireAuth } from "../middleware/requireAuth";
import { cachableRequest } from "../types/types";
import express, { Request, Response } from "express";
import { CACHE_TTL } from "../utils/redis";
import { getMountainPictures, getMountainReviews, getMountains, getSpecificMountain, getSpecificMountainForUser } from "../database_functions/mountainFunctions";

const router = express.Router();

/**
 * GET function that gets a paginated list of the mountains based off of search and sort parameters
 * found within the query. 200 response if successful, 500 if network error.
 */
router.get("/", checkCache(), async (req: cachableRequest, res: Response) => {
    try {
        // Get query params
        const region = req.query.region as string;
        const search = req.query.search as string;
        const sortBy = req.query.sortBy as string;
        const limit = parseInt(req.query.limit as string ) || 10;
        const cursor = parseInt(req.query.cursor as string);

        // Get mountains
        const results = await getMountains(region, search, sortBy, limit, cursor);

        // Set cache if not present
        if (req.cacheKey) {
            setCache(req.cacheKey, CACHE_TTL.MOUNTAINS, results);
        }

        res.status(200).json(results);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" })
    }
});

/**
 * GET function that provides the response for a specified mountain if found, otherwise
 * provides a 404 error if not found. It will also check for an access token,
 * if there is one found, then it will check to see if the mountain is in the user's bucketlist.
 */
router.get("/:mountainId", async (req: Request, res: Response) => {
    try {
        const authId = req.auth?.payload.sub;
        const mountainId = parseInt(req.params.mountainId);
        let response = null;
        // Do generic check for specific mountain if there is no auth id
        if (!authId) {
            response = await getSpecificMountain(mountainId);
        }
        else {
            response = await getSpecificMountainForUser(mountainId, authId);
        }
        console.log(response);

        // Return response
        if (!response) {
            res.status(404).json({ error: "No mountain found" });
            return;
        }
        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" })
    }
});

/**
 * GET method that gets a paginated reviews response of a mountain if found. If not found
 * provides a 404 error.
 */
router.get("/:mountainId/reviews", checkCache(), async (req: cachableRequest, res: Response) => {
    try {
        const mountainId = parseInt(req.params.mountainId);
        const limit = parseInt(req.query.limit as string ) || 10;
        const cursor = parseInt(req.query.cursor as string);
        const response = await getMountainReviews(mountainId, limit, cursor);

        // Return response
        if (!response) {
            res.status(404).json({ error: "No mountain found" });
            return;
        }
        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" })
    }
});


/**
 * GET method that gets a paginated photos response of a mountain if found. If not found
 * provides a 404 error.
 */
router.get("/:mountainId/photos", checkCache(), async (req: cachableRequest, res: Response) => {
    try {
        const mountainId = parseInt(req.params.mountainId);
        const limit = parseInt(req.query.limit as string ) || 10;
        const cursor = parseInt(req.query.cursor as string);
        const response = await getMountainPictures(mountainId, limit, cursor);

        // Return response
        if (!response) {
            res.status(404).json({ error: "No mountain found" });
            return;
        }
        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" })
    }
}); 

router.get("/recommended", requireAuth, async (req: Request, res: Response) => {
    try {
        const authId = req.auth?.payload.sub;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" })
    }
});

export default router;