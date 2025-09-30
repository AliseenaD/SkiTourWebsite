import { Mountain, Prisma } from "../generated/prisma";
import { MountainWithBucketlist, PaginatedResponse } from "../types/types";
import { prisma } from "../utils/prisma";

/**
 * A helper function that takes in data and determines the pagination status.
 * @param data - The data to provide in the page.
 * @param limit - The limit to the number of objects to go on the page.
 * @returns The paginated response object.
 */
export function paginationPackager(data: Array<any>, limit: number): PaginatedResponse {
    // Determine pagination status
    const hasNextPage = data.length > limit;
    const dataToReturn = hasNextPage ? data.slice(0, -1) : data;
    const nextCursor = dataToReturn.length > 0 ? dataToReturn[dataToReturn.length - 1].id.toString() : null;

    return {
        data: dataToReturn,
        pagination: {
            hasNextPage,
            nextCursor,
            limit
        }
    };
}

/**
 * A function that takes in the filtering and sorting criteria and provides a paginated response of the 
 * mountains from the database that match all of these criteria.
 * @param region - The passed in region for filtering.
 * @param search - The passed in text to filter for.
 * @param sortBy - The passed in order to sort by.
 * @param limit - The number of mountains to provide in one page.
 * @param cursor - The index to start generating the page from.
 * @returns A Promise of a paginated response object containing the data and the page information.
 */
export async function getMountains(region: string, search: string, sortBy: string, limit: number, cursor: number): Promise<PaginatedResponse> {
    // Build the query to apply
    const queryOptions: Prisma.MountainFindManyArgs = {
        where: {
            region: {
                equals: region,
                mode: "insensitive"
            },
            AND: {
                name: {
                    contains: search,
                    mode: "insensitive"
                }
            }
        },
        include: {
            _count: {
                select: { reviews: true }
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

    // Conditionally add the sortBy option to the query
    if (sortBy === 'trails') {
        queryOptions.orderBy = { trails: Prisma.SortOrder.desc };
    } else if (sortBy === 'area') {
        queryOptions.orderBy = { area: Prisma.SortOrder.desc };
    } else if (sortBy === 'snow') {
        queryOptions.orderBy = { snowfall: Prisma.SortOrder.desc };
    } else if (sortBy === 'reviews') {
        queryOptions.orderBy = { reviews: {
            _count: Prisma.SortOrder.desc
        } };
    } else if (sortBy === 'ratings') {
        queryOptions.orderBy = { average: Prisma.SortOrder.desc }
    }
    else {
        queryOptions.orderBy = { id: Prisma.SortOrder.asc }
    }
    
    // Get the mountains and determine pagination status
    const mountains = await prisma.mountain.findMany(queryOptions);
    const response = paginationPackager(mountains, limit);
    return response;
}

/**
 * A function that takes the mountain id and returns information regarding that mountain if mountain
 * is found.
 * @param mountainId - The passed in mountain id.
 * @returns Mountain if it was found plus false for bucketListed, otherwise null.
 */
export async function getSpecificMountain(mountainId: number): Promise<MountainWithBucketlist | null> {
    const mountain = await prisma.mountain.findUnique({
        where: {
            id: mountainId
        },
        include: {
            _count: {
                select: { reviews: true }
            }
        }
    });

    // Return null if no mountain found
    if (!mountain) {
        return null;
    }

    const returnMountain: MountainWithBucketlist = {
        mountain: mountain,
        bucketListed: false
    }

    return returnMountain;
}

/**
 * A function that retrieves specific information for the mountain and also determines if that
 * mountain was bucketlisted by the user or not.
 * @param mountainId - The ID of the mountain.
 * @param authId - The AuthID of the user.
 * @returns Promise<MountainWithBucketlist | null>
 */
export async function getSpecificMountainForUser(mountainId: number, authId: string): Promise<MountainWithBucketlist | null> {
    const [mountain, bucketListed] = await Promise.all([
        prisma.mountain.findUnique({
            where: {
                id: mountainId
            },
            include: {
                _count: {
                    select: { reviews: true }
                }
            }
        }),
        prisma.bucketList.findFirst({
            where: {
                mountainId: mountainId,
                author: {
                    auth0Id: authId
                }
            }
        })
    ]);

    // Return null if no mountain found
    if (!mountain) {
        return null;
    }

    const returnMountain: MountainWithBucketlist = {
        mountain: mountain,
        bucketListed: !!bucketListed
    };

    return returnMountain;
}

/**
 * A function that returns the paginated response of the reviews associated with a mountain based off of the
 * provided mountain id and pagination parameters.
 * @param mountainId - The mountain ID to get the reviews of.
 * @param limit - The number of reviews per page.
 * @param cursor - The index to start the page.
 * @returns Null if no mountain found, otherwise the paginated review response of the mountain.
 */
export async function getMountainReviews(mountainId: number, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // First get mountain and check if it exists
    const mountain = await prisma.mountain.findUnique({
        where: {
            id: mountainId
        },
        select: {
            reviews: {
                orderBy: { createdAt: Prisma.SortOrder.asc },
                include: {
                    _count: {
                        select: { likes: true }
                    }
                },
                take: limit + 1,
                ...(cursor && {
                    cursor: {
                        id: cursor
                    },
                    skip: 1
                })
            },
        },
    });

    // Return null if no mountain found
    if (!mountain) {
        return null;
    }

    // Apply pagination status
    const response = paginationPackager(mountain.reviews, limit);
    return response;
}

/**
 * A function that returns the paginated response of the photos associated with a mountain based off of the
 * provided mountain id and paginatino parameters.
 * @param mountainId - The mountain ID to get the reviews of.
 * @param limit - The number of reviews per page.
 * @param cursor - The index to start the page.
 * @returns Null if no mountain found, otherwise the paginated photo response of the mountain.
 */
export async function getMountainPictures(mountainId: number, limit: number, cursor: number): Promise<PaginatedResponse | null> {
    // First get the mountain and its pictures
    const mountain = await prisma.mountain.findUnique({
        where: {
            id: mountainId
        },
        select: {
            photos: {
                orderBy: { createdAt: Prisma.SortOrder.asc },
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

    // Ensure mountain is present
    if (!mountain) {
        return null;
    }
    
    // Apply pagination status
    const response = paginationPackager(mountain.photos, limit);
    return response;
}

export async function getRecommendedMountains(authId: string) {
    // First get the user
    const user = await prisma.user.findUnique({
        where: {
            auth0Id: authId
        }
    });


}