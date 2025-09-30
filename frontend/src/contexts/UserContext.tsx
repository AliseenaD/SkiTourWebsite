import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { ContextUser } from "../types/types";
import { useAuthToken } from "./AuthTokenContext.tsx";
import { checkAccountExists } from "../api/user.ts";
import { useNavigate } from "react-router-dom";

/**
 * Type defining the UserContext information. Can either hold the context user info, or be null if the
 * user is not signed in last is still awaiting retrieval of the user.
 * @property {ContextUser | null} contextUser - The user information to store in the context.
 * @property {boolean} loading - Determines if actively attempting to retrieve context user.
 * @method addContextUser - Provides the information to set the user context.
 */
interface UserContextType {
    contextUser: ContextUser | null;
    loading: boolean;
    addContextUser: (id: number, name: string, picture: string) => void;
}

const UserContext = createContext<UserContextType>({
    contextUser: null,
    loading: true,
    addContextUser: () => {}
});

/**
 * Provides the component that manages the user context throughout the application. This includes basic 
 * information that can be used for customization purposes throughout by all children.
 * @param param0 - All of the children components passed to it.
 * @returns UserContext provider wrapping children with the context
 */
function UserContextProvider({ children }: { children: ReactNode }) {
    const { accessToken } = useAuthToken();
    const [contextUser, setContextUser] = useState<ContextUser | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const navigate = useNavigate();

    /**
     * A useEffect that automatically updates whenever the access token changes.
     * if it is cleared, then the user is cleared from the user context (as user has been logged out).
     * If it is created, then there is a check to see if user exists in database(will set contextUser if so).
     * If the user is not in the database, will redirect to the account page to complete account creation.
     */
    useEffect(() => {
        /**
         * A function to check whether to clear the user context or add information to it 
         * depending on if the access token is present.
         */
        const checkUser = async () => {
            // If access token has been revoked, then clear the user state
            if (!accessToken) {
                setContextUser(null);
                return;
            }
            setLoading(true);
            try {
                // if user found then navigate to home page
                const userResponse = await checkAccountExists(accessToken!);
                if (userResponse?.id !== undefined) {
                    setContextUser(userResponse);
                }
            }
            catch (error) {
                console.error("There was an error checking user account", error);
            }
            finally {
                setLoading(false);
            }
        };

        checkUser();
    }, [accessToken, navigate]);

    /**
     * A function that takes in relevant information to be stored as the context user and stores it. To 
     * be used if the user is redirected to the Account page to create an account within the database.
     * @param id - The ID of the user.
     * @param name - The name of the user.
     * @param picture - The profile picture of the user.
     * @param email - The email of the user.
     */
    const addContextUser = (id: number, name: string, picture: string) => {
        const user: ContextUser = {
            id: id,
            name: name,
            picture: picture,
        };
        setContextUser(user);
        navigate('/');
    };

    const value = { contextUser, loading, addContextUser };
    return (
        <UserContext.Provider value={ value }>
            {children}
        </UserContext.Provider>
    );
}

const useUserContext = () => useContext(UserContext);

export { useUserContext, UserContextProvider }
