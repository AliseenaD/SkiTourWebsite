import { ContextUser, ResponseUser } from "../types/types";
import { createPhoto, deletePhoto } from "../util/firebase.ts";

const API_URL = process.env.REACT_APP_API_URL;

/**
 * A function that is meant to check if a user exists within the database. If so, it returns the user containing
 * the information necessary to maintain the context.
 * @param accessToken - The access token needed to access the API route.
 * @returns A promise of a user or undefined if no user is returned.
 */
export async function checkAccountExists(accessToken: string): Promise<ContextUser | null> {
    try {
        // Get the response and check it
        const response = await fetch(`${API_URL}/user`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${accessToken}`
            }
        });
        if (!response.ok) {
            throw new Error("Network response failed");
        }

        // If response is not null, then form it into ContextUser, otherwise return null
        const user: ResponseUser = await response.json();
        if (!user) {
            return null;
        }

        const contextUser: ContextUser = {
            id: user.id,
            name: user.name,
            picture: user.picture
        };

        return contextUser;
    }
    catch (error) {
        console.error("An error occurred", error);
        throw error;
    }
}

/**
 * A function that takes in the necessary information to create a new user by communicating with the API.
 * First, it will create any images necessary in the Firebase storage and then pass those urls from the created images
 * into the photo field of the user.
 * @param accessToken - Access token for authorization.
 * @param authId - The auth0ID of the user.
 * @param name - Name of the user.
 * @param skierType - Skier type of the user.
 * @param skierLevel - Skier level of the user.
 * @param hometown - Hometown of the user.
 * @param photo - Photo file of the user.
 * @param backgroundImage - Background image of the user.
 * @returns Promise<CreateUserResponse>
 */
export async function createAccount(accessToken: string, authId: string, name: string, skierType: string, skierLevel: string, hometown: string, photo: File | string, backgroundImage:string): Promise<ResponseUser> {
    try {
        // Upload the profile picture to firebase (checking to see if any was uploaded or not)
        let profilePhoto = ''
        if (typeof photo === 'string' && photo.toLowerCase() === 'skier') {
            profilePhoto = "https://firebasestorage.googleapis.com/v0/b/ski-tour-77d0f.appspot.com/o/skierProfile.jpg?alt=media&token=7e770145-5f9a-4285-9b5d-3d07c5f75918";
        }
        else if (typeof photo === 'string' && photo.toLowerCase() === 'snowboarder') {
            profilePhoto = "https://firebasestorage.googleapis.com/v0/b/ski-tour-77d0f.appspot.com/o/snowboarderProfile.jpeg?alt=media&token=33c25fc8-ac69-4ddf-bb65-003c62cf2d06"
        }
        else if (typeof photo === 'string') {
            throw new Error("Photo must be a file");
        }
        else {
            profilePhoto = await createPhoto(photo, authId);
        }

        // create user
        const response = await fetch(`${API_URL}/user`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${accessToken}`
            },
            body: JSON.stringify({
                name,
                authId,
                skierType,
                skierLevel,
                hometown,
                profilePhoto,
                backgroundImage
            })
        });

        // Delete photo from firebase and throw error if network fails
        if (!response.ok) {
            console.log(await response.json());
            deletePhoto(profilePhoto);
            throw new Error("Network response failed");
        }

        // Get the user and return it
        const user: ResponseUser = await response.json();
        return user;
    }
    catch (error) {
        console.error("An error occurred", error);
        throw error;
    }
}