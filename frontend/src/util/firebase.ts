import { initializeApp } from "firebase/app";
import { getStorage, ref, getDownloadURL, uploadString, deleteObject, uploadBytes } from "firebase/storage";

/**
 * Define the configuration object for firebase.
 */
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: "G-R5CC7MRVHN"
};

export const firebase = initializeApp(firebaseConfig);

/**
 * A function that takes in the image to delete from the firebase storage.
 * @param imageUrl - The url of the image to be deleted.
 */
export async function deletePhoto(imageUrl: string): Promise<void> {
  try {
    const storage = getStorage();
    const imagePath = decodeURIComponent(imageUrl.split('/o/')[1].split('?')[0]);
    const imageRef = ref(storage, imagePath);
    await deleteObject(imageRef);
  } catch(error) {
    console.error("Error occurred while deleting images from firebase:", error);
    throw error;
  }
}

/**
 * A function that takes a photo and an id and generates a new photo within the firebase 
 * database.
 * @param photo - The photo to be uploaded.
 * @param id - The authId of the user to upload the photo under.
 * @returns The picture url for the photo.
 */
export async function createPhoto(file: File, id: string): Promise<string> {
  try {
    // Upload the photo as photo string
    const storage = getStorage();
    const fileExtension = file.name.split('.').pop() || 'jpg';
    const filename = `profile/${id}/${Date.now()}.${fileExtension}`;
    const photoRef = ref(storage, filename);

    await uploadBytes(photoRef, file);

    // Get the url reference
    const picture = await getDownloadURL(photoRef);
    return picture;
  }
  catch (error) {
    console.error("Error occurred while creating image from firebase:", error);
    throw error;
  }
}

export { getStorage, ref, getDownloadURL, uploadString };