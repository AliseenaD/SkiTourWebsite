import { Request } from "express";
import { Mountain } from "../generated/prisma";

/**
 * An interface that extends the Request type to allow for a 
 * cache key.
 * @property {string} cacheKey - The cache key to place in the request
 */
export interface cachableRequest extends Request {
    cacheKey?: string;
}

/**
 * An interface that defines the api error that can occur.
 * @property {number} status - Status code of error
 * @property {Array} errors - The error information
 */
export interface ApiError extends Error {
    status?: number;
    errors?: Array<{
        path: string;
        message: string;
        errorCode?: string;
    }>;
}

/**
 * An interface that defines all of the properties of a user profile.
 * @property {number} id - The user ID.
 * @property {string} auth0Id - The Auth0ID of the user.
 * @property {string} email - The email of the user.
 * @property {name} name - The name of the user.
 * @property {string} skierType - The skier type of the user.
 * @property {string} skierLevel - The skier level of the user.
 * @property {string} picture - The profile picture of the user.
 * @property {string} hometown = The hometown of the user.
 * @property {background} background - The background picture of the user's profile.
 * @property {number} numReviews - The number of reviews made by the user.
 * @property {number} numFollowers - The number of users that follow the user.
 * @property {number} numFollowing - The number of users the user is following.
 * @property {boolean} isFollowing - Whether the user is following the logged in user.
 * @property {boolean} isFollowed - Whether the user is followed by the logged in user.
 * @property {boolean} isUser - Tells if the specified user is the logged in user
 */
export interface User {
    id: number;
    auth0Id: string;
    email?: string;
    name: string;
    skierType: string;
    skierLevel: string;
    picture: string;
    hometown: string;
    background: string;
    numReviews: number;
    numFollowers: number;
    numFollowing: number;
    isFollowing?: boolean;
    isFollowed?: boolean;
    isUser?: boolean;
}

/**
 * The expected type for a user's information when creating a new user.
 * @property {string} auth0Id - The Auth0ID of the user.
 * @property {string} email - The email of the user.
 * @property {name} name - The name of the user.
 * @property {string} skierType - The skier type of the user.
 * @property {string} skierLevel - The skier level of the user.
 * @property {string} hometown = The hometown of the user.
 * @property {string} profilePhoto - The profile picture of the user.
 * @property {background} backgroundImage - The background picture of the user's profile.
 */
export interface UserUpload {
    auth0Id: string;
    name: string;
    email: string;
    skierType: string;
    skierLevel: string;
    hometown: string;
    profilePhoto: string;
    backgroundImage: string
}

/**
 * A type that defines the information that goes into a paginated response.
 * @property {any} data - The data associated with the paginated response.
 * @property {object} pagination - The data object that encapsulates the pagination information
 */
export interface PaginatedResponse {
    data: any;
    pagination: {
        hasNextPage: boolean;
        nextCursor: string | null;
        limit: number
    }
}

/**
 * A type that defines the mountain response found for getting a specific mountain.
 * It provides the general information while also providing a boolean to show if that
 * mountain exists in the user's bucket list or not (if the user is logged in, otherwise just
 * false).
 * @property {Mountain} mountain - The mountain.
 * @property {boolean} bucketListed - Whether or not that mountain has been bucketlisted. 
 */
export interface MountainWithBucketlist {
    mountain: Mountain;
    bucketListed: boolean;
}