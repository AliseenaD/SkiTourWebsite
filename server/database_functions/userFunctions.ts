import { Follows, Prisma, User } from "../generated/prisma";
import { PrismaClientKnownRequestError } from "../generated/prisma/runtime/library";
import { PaginatedResponse, UserUpload } from "../types/types";
import { prisma } from "../utils/prisma";
import { paginationPackager } from "./mountainFunctions";

/**
 * A function that takes in the information necessary and creates a new user.
 * @param newUser - The information for the new user to create.
 * @returns A new user.
 */
export async function createUser(newUser: UserUpload): Promise<User> {
    // Ensure to check for error if user already exists
    try {
        const user = await prisma.user.create({
            data: {
                auth0Id: newUser.auth0Id!,
                name: newUser.name,
                email: newUser.email, 
                skierType: newUser.skierType, 
                skierLevel: newUser.skierLevel, 
                hometown: newUser.hometown,
                picture: newUser.profilePhoto,
                background: newUser.backgroundImage
            }
        });

        return user;
    }
    catch (error) {
        // Check error for if user already exists
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new Error('User already exists');
        }
        throw error;
    }
}

/**
 * A function that takes in an AuthId and attempts to find a user based on that AuthID. Function is meant
 * to be used when a user initially creates an account or attempts to log in.
 * @param userAuthId - The AuthID to find the user by.
 * @returns User if the user exists in the database otherwise null, signifying a user must be created.
 */
export async function getLoggedInUser(userAuthId: string): Promise<User | null> {
    // Retrieve the user
    const user = await prisma.user.findUnique({
        where: {
            auth0Id: userAuthId
        }
    });

    if (!user) {
        return null;
    }

    return user;
}

/**
 * Gets a specific user and returns information regarding that account. Additionally, if logged in, checks the
 * followers and following fields to see if logged in user is within that field. 
 * @param userAuthId - The authId of the user making the call.
 * @param userId - The ID of the user to find info on.
 * @returns Promise of a user or null if no user found.
 */
export async function getUser(userAuthId: string | undefined, userId: number): Promise<Prisma.UserGetPayload<{
  include: {
    _count: { select: { reviews: true, followers: true, following: true } },
    followers: { where: { follower: { auth0Id: string } }, select: { id: true } },
    following: { where: { following: { auth0Id: string } }, select: { id: true } }
  }
}> | null> {
    // Get the user
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
        include: {
            _count: {
                select: { reviews: true, followers: true, following: true }
            },
            // Include this portion only if user is logged in
            ...(userAuthId && {
                followers: {
                    where: {
                        follower: {
                            auth0Id: userAuthId
                        }
                    },
                    select: { id: true }
                },
                following: {
                    where: {
                        following: {
                            auth0Id: userAuthId
                        }
                    },
                    select: { id: true }
                }
            })
        }
    });

    if (!user) {
        return null;
    }
    return user;
}

/**
 * A function that takes in an authId and finds the user based on this Id and produces a pagination response
 * of all of that user's reviews (if a user is found).
 * @param userId - The ID of the user to find reviews of.
 * @param limit - The number of reviews per page.
 * @param cursor - The current index of reviews to start the page off of.
 * @returns Paginated response of the reviews if user found otherwise null.
 */
export async function getUserReviews(userId: number, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // Get the user and their reviews
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            auth0Id: true,
            name: true,
            picture: true,
            skierLevel: true,
            reviews: {
                orderBy: { createdAt: Prisma.SortOrder.desc },
                take: limit + 1,
                ...(cursor && {
                    cursor: {
                        id: cursor
                    },
                    skip: 1
                }),
                include: {
                    photos: true,
                    mountain: {
                        select: {
                            id: true,
                            name: true,
                            picture: true
                        }
                    },
                    _count: { select: { likes: true } }
                }
            }
        }
    });

    // Null if no user
    if (!user) {
        return null;
    }

    return paginationPackager(user.reviews, limit);
}   

/**
 * A function that gets all of the liked reviews of a user and returns them in a paginated
 * fashion.
 * @param userId - The ID to find the user by.
 * @param limit - The limit to number of reviews to include in the page.
 * @param cursor - The index to begin counting reviews for the page.
 * @returns The paginated response of the reviews, otherwise null if no user found.
 */
export async function getUserLikes(userId: number, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // Get the user and their likes
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            likes: {
                include: {
                    review: {
                        include: {
                            mountain: {
                                select: {
                                    id: true,
                                    name: true,
                                    picture: true
                                }
                            },
                            photos: true,
                            author: {
                                select: {
                                    auth0Id: true,
                                    name: true,
                                    skierLevel: true,
                                    picture: true
                                }
                            },
                            _count: {
                                select: { likes: true }
                            }
                        }
                    }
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

    if (!user) {
        return null;
    }

    return paginationPackager(user.likes, limit);
}

/**
 * A function that gets all of the followers of a user and returns them in 
 * a paginated fashion.
 * @param userId - The ID to find the user by.
 * @param limit - The number of followers to present in page.
 * @param cursor - The index to begin displaying the followers for a page.
 * @returns The followers if a user is found, otherwise null
 */
export async function getUserFollowers(userId: number, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // Get the followers of the user
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            followers: {
                include: {
                    follower: true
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

    if (!user) {
        return null;
    }

    return paginationPackager(user.followers, limit);
}

/**
 * A function that gets all of the the accounts a user is following and returns them in 
 * a paginated fashion.
 * @param authId - The AuthID to find the user by.
 * @param limit - The number of followed accounts to present in page.
 * @param cursor - The index to begin displaying the followed accounts for a page.
 * @returns The followed accounts if a user is found, otherwise null
 */
export async function getUserFollowing(userId: number, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // Get the followers of the user
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            following: {
                include: {
                    following: true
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

    if (!user) {
        return null;
    }

    return paginationPackager(user.following, limit);
}

/**
 * Gets a paginated response of all of the mountains on a specific user's bucketlist.
 * @param authId - The AuthId of the user to get the buckelist.
 * @param region - The region for filtering the mountains of the bucketlist.
 * @param sortBy - The way in which to sort the found mountains.
 * @param limit - The total number of mountains to present on a page.
 * @param cursor - The index to start displaying the current page of mountains.
 * @returns A paginated response of buckelist mountains, otherwise null if no user found.
 */
export async function getUserBucketList(authId: string, region: string, sortBy: string, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // First look for user and provide check that is found
    const user = await prisma.user.findUnique({
        where: {
            auth0Id: authId
        }
    });
    if (!user) {
        return null;
    }

    // Build the filtering conditions
    const filter = {
        authorId: user.id,
        mountain: {
            region: "",
            search: ""
        }
    };

    // Add filtering and search
    if (region) {
        filter.mountain.region = region;
    }

    // Conditionally add the sortBy option to the query
    let orderBy: any = { id: Prisma.SortOrder.asc };

    if (sortBy === 'trails') {
        orderBy = { mountain: { trails: Prisma.SortOrder.desc } };
    } else if (sortBy === 'area') {
        orderBy = { mountain: { area: Prisma.SortOrder.desc } };
    } else if (sortBy === 'snow') {
        orderBy = { mountain: { snowfall: Prisma.SortOrder.desc } };
    }

    // Now accumulate bucketlist
    const bucketlist = await prisma.bucketList.findMany({
        where: filter,
        include: {
            mountain: true
        },
        orderBy,
        take: limit + 1,
        ...(cursor && {
            cursor: {
                id: cursor
            },
            skip: 1
        })
    });

    return paginationPackager(bucketlist, limit);
}

/**
 * A function that creates a new following relation between a follower and a following.
 * @param followerId - The ID of the follower.
 * @param followedId - The ID of the followed.
 * @returns The following relation, otherwise null if the follower or followed cannot be found.
 */
export async function followUser(followerId: number, followedId: number): Promise<Follows> {
    // Create the following relation 
    const followRelation = await prisma.follows.create({
        data: {
            follower: { connect: { id: followerId } },
            following: { connect: { id: followedId } }
        }
    });

    return followRelation;
}   

/**
 * A function that takes a followers AuthId and a followed AuthId and deletes the relation between the two.
 * @param followerId - Follower ID.
 * @param followedId - The followed ID.
 * @returns The deleted Follows relation.
 */
export async function removeFollows(followerId: number, followedId: number): Promise<Follows> {
    // Find and delete relation
    const follows = await prisma.follows.delete({
        where: {
            followerId_followingId: {
                followerId: followerId,
                followingId: followedId
            }
        }
    });

    return follows;
}