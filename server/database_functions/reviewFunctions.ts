import { ReviewLike } from "../generated/prisma";
import { PaginatedResponse } from "../types/types";
import { prisma } from "../utils/prisma";
import { paginationPackager } from "./mountainFunctions";

/**
 * A function that posts a new Review Like to the database based off of a user and a review.
 * @param authId - The AuthId of the user to connect the Review like to.
 * @param reviewId - The Review Id to connect the like to.
 * @returns A review if successful
 */
export async function postLike(authId: string, reviewId: number): Promise<ReviewLike> {
    // Create like and return it
    const like = await prisma.reviewLike.create({
        data: {
            author: { connect: { auth0Id: authId} },
            review: { connect: { id: reviewId } }
        }
    });

    return like;
}

/**
 * A function that deletes a review like from the database if it exists.
 * @param likeId - The ID of the like to remove.
 * @returns The deleted like, otherwise null if not found.
 */
export async function deleteLike(likeId: number): Promise<ReviewLike | null> {
    // Get the like and delete it
    const like = await prisma.reviewLike.delete({
        where: {
            id: likeId
        }
    });

    if (!like) {
        return null;
    }

    return like;
}

/**
 * A function that takes in a review ID and returns a paginated response of all of the individuals who have liked it.
 * @param reviewId - The ID of the review to get the likes of.
 * @param limit - 
 * @param cursor 
 * @returns 
 */
export async function getReviewLikes(reviewId: number, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // Get review and ensure it is not null
    const review = await prisma.reviewItem.findUnique({
        where: {
            id: reviewId
        },
        select: {
            likes: {
                include: {
                    author: true
                },
                take: limit + 1,
                ...(cursor && {
                    cursor: {
                        id: cursor
                    },
                    skip: 1
                })
            }
        }
    });

    if (!review) {
        return null;
    }

    // Paginate and return
    return paginationPackager(review.likes, limit);
}