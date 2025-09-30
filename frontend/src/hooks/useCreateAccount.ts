import React, { useEffect, useRef, useState } from "react";
import { createAccount } from "../api/user.ts";
import { useAuthToken } from "../contexts/AuthTokenContext.tsx";
import { useUserContext } from "../contexts/UserContext.tsx";
import { useAuth0 } from "@auth0/auth0-react";

/**
 * A hook that provides all of the funcationality and states needed for the create new profile form as well as the edit 
 * profile form. 
 * @returns All of the states and necessary handler functions that will allow for users to update or create
 * a new profile.
 */
export const useCreateAccount = () => {
    const { accessToken } = useAuthToken();
    const { user } = useAuth0();
    const { addContextUser } = useUserContext();
    const backgrounds = [
        "https://firebasestorage.googleapis.com/v0/b/ski-tour-77d0f.appspot.com/o/background%2Fbackground1.jpg?alt=media&token=146758b5-069b-4c44-ab3f-fbfafdc657e6", 
        "https://firebasestorage.googleapis.com/v0/b/ski-tour-77d0f.appspot.com/o/background%2Fbackground2.jpg?alt=media&token=754595f6-9a79-4bf1-ad0e-d8842a001e16",
        "https://firebasestorage.googleapis.com/v0/b/ski-tour-77d0f.appspot.com/o/background%2Fbackground3.jpg?alt=media&token=f8dfc34f-2fa9-4bb6-bc54-5d8dfaee68da",
        "https://firebasestorage.googleapis.com/v0/b/ski-tour-77d0f.appspot.com/o/background%2Fbackground4.jpg?alt=media&token=22c9384f-de77-4330-a6d6-0b7b4a70a8d5",
        "https://firebasestorage.googleapis.com/v0/b/ski-tour-77d0f.appspot.com/o/background%2Fbackground5.jpg?alt=media&token=9d55e297-320b-496b-938d-90bd4ab94081"
    ]
    const [name, setName] = useState<string>("");
    const [homeTown, setHometown] = useState<string>("");
    const [skierType, setSkierType] = useState<string>("");
    const [skierLevel, setSkierLevel] = useState<string>("");
    const [profilePhoto, setProfilePhoto] = useState<File | string | null>(null);
    const [profilePreview, setProfilePreview] = useState<string | null>(null);
    const [background, setBackground] = useState<string>(backgrounds[0]);
    const [complete, setComplete] = useState<boolean>(false);
    const photoInput = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [isDragOver, setIsDragOver] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    /**
     * Handles when a photo file is uploaded by setting the profile photo state
     * and also updating the photo preview state. Also ensures to check that the file
     * is less than 5MB.
     * @param file 
     */
    const handleFileUpload = (file: File) => {
        // Set max size and check for that
        const maxSize = 5 * 1024 * 1024 
        if (file.size > maxSize) {
            setError("File size must be less than 5MB. Please choose a smaller image.");
            // Clear the input
            if (photoInput.current) {
                photoInput.current.value = '';
            }
            setProfilePhoto(null);
            setProfilePreview(null);
            return;
        }

        // Set file image
        if (file && file.type.startsWith('image/')) {
            setError("");
            setProfilePhoto(file);
            // Create a preview of the file
            const reader = new FileReader();
            reader.onload = (e) => {
                setProfilePreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    /**
     * Handles what occurs when a file is uploaded into the input element.
     * @param e - The event of the input element.
     */
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFileUpload(file);
        }
    }

    /**
     * Handles what occurs when the profile photo div is clicked (uploading of photo).
     */
    const handleDivClick = () => {
        photoInput.current?.click();
    }

    /**
     * Sets the drag over to true whenever a photo is dragged into the 
     * profile photo div.
     * @param e Drag event.
     */
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    }

    /**
     * Sets the drag over to false whenever a photo is removed from the 
     * profile photo div.
     * @param e Drag event.
     */
    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    }

    /**
     * Handles the upload of a file whenever a photo is drag and dropped.
     * @param e Drag event.
     */
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);

        const file = e.dataTransfer.files[0];
        if (file) {
            // Update the hidden input's files
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(file);
            if (photoInput.current) {
                photoInput.current.files = dataTransfer.files;
            }
            handleFileUpload(file);
        }
    }

    /**
     * Checks to ensure all the states are complete, then uploads the profile to the 
     * server for creation and adds that profile to the context user.
     * @param e - HTML form element.
     * @returns null
     */
    const uploadProfile = async (e: React.FormEvent<HTMLFormElement>) => {
        setLoading(true);
        e.preventDefault();
        // Do nothing if states are empty
        if (!name || !homeTown || !skierType || !skierLevel || !background) {
            return;
        }
        // First assign profile photo if none was uploaded
        if (!profilePhoto && skierType === 'Skier') {
            setProfilePhoto('skier');
        }
        else if (!profilePhoto && skierType === 'Snowboarder') {
            setProfilePhoto('snowboarder');
        }

        // Create new user with server and add to the context
        try {
            // Get the authid
            const authId = user?.sub;
            const response = await createAccount(accessToken!, authId!, name, skierType, skierLevel, homeTown, profilePhoto!, background);
            addContextUser(response.id, response.name, response.picture);
        }
        catch (error) {
            console.error(error);
            throw error;
        } 
        finally {
            setLoading(false);
        }
    };

    /**
     * Automatically update whenever the fields of all the form are complete or not.
     */
    useEffect(() => {
        if (!name || !homeTown || !skierType || !skierLevel || !background) {
            setComplete(false);
        }
        else {
            setComplete(true);
        }
    }, [name, homeTown, skierType, skierLevel, profilePhoto, background])

    return {
        backgrounds,
        name,
        setName,
        homeTown,
        setHometown,
        skierType,
        setSkierType,
        skierLevel,
        setSkierLevel,
        profilePhoto, 
        profilePreview,
        setProfilePreview,
        setProfilePhoto,
        background, 
        setBackground,
        isDragOver,
        photoInput,
        complete,
        handleDrop,
        handleDragLeave,
        handleDragOver,
        handleDivClick,
        handleFileChange,
        uploadProfile,
        loading,
        error
    };
};