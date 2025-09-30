import { use, useCallback, useEffect, useState } from "react";
import { MountainInformation } from "../types/types";
import { fetchSpecificMountain } from "../api/mountain.ts";

/**
 * A hook that handles all of the logic and functionality for the specific mountain pages
 * of the website. Will be fetching the revies, information, pictures, and posting review functionalities
 * of the page.
 * @param id - The ID of the mountain to associate all of the logic with.
 * @returns The states and function necessary for components to use.
 */
export const useMountainInfo = (id: number) => {
    const [mountainInfo, setMountainInfo] = useState<MountainInformation | null>(null);
    const [reviewOpen, setReviewOpen] = useState<boolean>(false);
    const [text, setText] = useState<string>("");
    const [rating, setRating] = useState<number>(0);
    const [formError, setFormError] = useState<string>("");
    const [formLoading, setFormLoading] = useState<boolean>(false);

    /**
     * A function that fetches the mountain information and sets the mountainInfo state to the
     * result of that call.
     */
    const fetchMountainInfo = useCallback(async () => {
        try {
            const mountain = await fetchSpecificMountain(id);
            setMountainInfo(mountain);
        }
        catch (error) {
            console.error("An error occurred while retrieving mountains", error);
        }
    }, [id]);

    /**
     * Handles the submission of the review form. Checks
     * to make sure the inputs are correct before submitting.
     * @returns void if inputs are wrong.
     */
    const handleFormSubmit = () => {
        if (!text || rating === 0) {
            setFormError("Please fill out all fields before submitting your review.");
            return;
        }
        setFormLoading(true);
        try {
            console.log("submitted");
        }   
        catch {
            setFormError("An error occurred while submitting your review. Please try again later.");
        }
        finally {
            setFormLoading(false);
        }
    }

    /**
     * Automatically update mountainInfo upon change of fetchMountainInfo (should only
     * happen upon page load)
     */
    useEffect(() => {
        fetchMountainInfo();
    }, [fetchMountainInfo]);

    return {
        mountainInfo,
        reviewOpen,
        text,
        rating,
        setReviewOpen,
        setText,
        setRating,
        handleFormSubmit,
        formError,
        formLoading
    };
};
