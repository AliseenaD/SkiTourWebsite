import { useAuth0 } from "@auth0/auth0-react";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

/**
 * Type definition for the AuthToken Context
 * @property {string | undefined} accessToken - The Auth0 access token, undefined if not authenticated or not yet retrieved.
 * @property {ContextUser | null} user - The basic information of the logged in user, null if not authenticated or not yet retrieved.
 */
interface AuthTokenContextType {
    accessToken: string | undefined;
}

const AuthTokenContext = createContext<AuthTokenContextType>({
    accessToken: undefined
});

/**
 * Provider component that manages the Auth0 access token state and makes it available to all children 
 * components for use.
 * @param param0 - All of the children components passed to it.
 * @returns AuthTokenContext provider wrapping children with the context
 */
function AuthTokenProvider({ children }: { children: ReactNode }) {
    const { getAccessTokenSilently, isAuthenticated } = useAuth0();
    const [accessToken, setAccessToken] = useState<string>();

    /**
     * Retrieves the Auth0 access token and stores it within the accessToken state.
     */
    useEffect(() => {
        const getAccessToken = async () => {
            try {
                // Get access token silently
                const token = await getAccessTokenSilently({
                    authorizationParams: {
                        audience: process.env.REACT_APP_AUTH0_AUDIENCE,
                        scope: "profile email"
                    }
                });
                setAccessToken(token);
            }
            catch (error) {
                console.error(error);
            }
        }

        if(isAuthenticated) {
            getAccessToken();
        }
    }, [getAccessTokenSilently, isAuthenticated]);

    const value = { accessToken };
    return (
        <AuthTokenContext.Provider value={value}>
            {children}
        </AuthTokenContext.Provider>
    );
}

const useAuthToken = () => useContext(AuthTokenContext);

export { useAuthToken, AuthTokenProvider }