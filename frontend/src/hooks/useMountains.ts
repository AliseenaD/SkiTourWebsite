import { useEffect, useState } from "react";
import { fetchMountains } from "../api/mountain.ts";
import { Mountain, Pagination } from "../types/types";

/**
 * A hook that is used to get a list of mountains from the server given the parameters and provide the associated information 
 * related to loading those mountains.
 * @param limit - The total number of mountains to provide within the list.
 * @param cursor - The index to start retrieving mountains from within the server.
 * @param region - The region to retrieve mountains from.
 * @param search - The search to filter mountains by.
 * @param sortBy - The order in which to sort the mountains.
 * @returns mountains, pagination, and isLoading states that describe the API response from getting the 
 * mountains.
 */
export const useMountains = (limit: number, cursor: number, region?: string, search?: string, sortBy?: string) => {
    const [mountains, setMountains] = useState<Mountain[]>([]);
    const [pagination, setPagination] = useState<Pagination>();
    const [isLoading, setIsLoading] = useState<boolean>(false);

    /**
     * Automatically update mountains upon change of any of the parameters
     * (should only happen upon page load and when user changes parameters).
     */
    useEffect(() => {   
        /**
         * A function that takes in all of the query information and gets a list of mountains from the api
         * to set as the mountains. The query information is meant to filter down which mountains to return from the server.
         * @param region - The region of the mountains to filter on.
         * @param search - The search text to filter the mountains on.
         * @param sortBy - The order in which to sort the mountains based off of.
         * @param limit - The total number of mountains to return at once.
         * @param cursor - The index to start returning the page of mountains from.
         */
        const getMountains = async () => {
            try {
                setIsLoading(true);
                const response = await fetchMountains(limit, cursor, region, search, sortBy);
                setMountains(response.data);
                setPagination(response.pagination);
            }
            catch(error) {
                console.error("An error occurred while retrieving mountains", error);
                setMountains([]);
            }
            finally {
                setIsLoading(false);
            }
        };

        getMountains();
    }, [limit, cursor, region, search, sortBy]);

    return {
        mountains,
        isLoading,
        pagination
    };
};