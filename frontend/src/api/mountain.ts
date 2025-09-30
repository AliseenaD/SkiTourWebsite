import { MountainInformation, PaginatedNetworkResponse } from "../types/types";

const API_URL = process.env.REACT_APP_API_URL;

/**
 * A function that takes in all of the query information and gets a list of mountains from the api
 * to return. The query information is meant to filter down which mountains to return from the server.
 * @param region - The region of the mountains to filter on.
 * @param search - The search text to filter the mountains on.
 * @param sortBy - The order in which to sort the mountains based off of.
 * @param limit - The total number of mountains to return at once.
 * @param cursor - The index to start returning the page of mountains from.
 * @returns A Promise of the mountains response array.
 */
export async function fetchMountains
(limit: number, cursor: number, region?: string, search?: string, sortBy?: string): Promise<PaginatedNetworkResponse> {
    try {
        const response = await fetch(`${API_URL}/mountains?limit=${limit}&cursor=${cursor}
            ${region ? `&region=${region}` : ''}${search ? `&search=${search}` : ''}${sortBy ? `&sortBy=${sortBy}` : ''}`);
        if (!response.ok) {
            throw new Error("Network response failed");
        }
        
        const mountains = await response.json();
        return mountains;
    }
    catch (error) {
        console.error("An error occurred while fetching mountains", error);
        throw error;
    }
}

/**
 * A function that takes in the id of a mountain and fetches the information regarding that
 * mountain and then returns it.
 * @param id - The ID of the mountain.
 * @returns A Promise of a mountain.
 */
export async function fetchSpecificMountain(id: number): Promise<MountainInformation> {
    try {
        const response = await fetch (`${API_URL}/mountains/${id}`);
        if (!response.ok) {
            throw new Error("Network response failed");
        }

        const mountain = await response.json();
        return mountain;
    }
    catch (error) {
        console.error("An error occurred while fetching mountain", error);
        throw error;
    }
}