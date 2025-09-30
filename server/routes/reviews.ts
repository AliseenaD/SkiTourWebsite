import { invalidateCache } from "../middleware/cacheMiddleware";
import { requireAuth } from "../middleware/requireAuth";
import express, { Request, Response } from "express";
import { ReviewLike } from "../generated/prisma";
import { deleteLike, postLike } from "../database_functions/reviewFunctions";


const router = express.Router();

/**
 * POST function that adds a new like to a passed in review. Successful if like is
 * made, otherwise provides a 404 error if no user found, otherwise 500 error.
 */
router.post('/:reviewId/add', requireAuth, async (req: Request, res: Response) => {
    try {
        const authId = req.auth?.payload.sub;
        const reviewId = parseInt(req.params.reviewId);
        // Get the response
        const like: ReviewLike | null = await postLike(authId!, reviewId);
        
        if (!like) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        // Reset the user's like cache
        invalidateCache([`/user/${authId}/likes`]);

        res.status(201).json(like);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

/**
 * DELETE function that deletes a like from the database based on the passed in
 * like id. Provides 204 upon success, otherwise 404 if no like found and 500 if internal
 * server error.
 */
router.delete('/:likeId/remove', requireAuth, async (req: Request, res: Response) => {
    try {
        const authId = req.auth?.payload.sub;
        const likeId = parseInt(req.params.likeId);
        // Get the response
        const like: ReviewLike | null = await deleteLike(likeId);
        
        if (!like) {
            res.status(404).json({ error: "Like not found" });
            return;
        }

        // Reset the user's like cache
        invalidateCache([`/user/${authId}/likes`]);

        res.status(204).json(like);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

export default router;