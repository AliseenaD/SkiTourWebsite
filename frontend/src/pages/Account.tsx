import AccountForm from "../components/account/FormHolder.tsx";
import { useUserContext } from "../contexts/UserContext.tsx";

/**
 * Renders the Account page conditionally on whether or not the context user has finished 
 * retrieving the user (or null). If still retrieving, provides just a loading div,
 * otherwise loads the create account form.
 * @returns Account page component.
 */
export default function Account() {
    const { loading } = useUserContext();

    // Render loading screen if user attempting to be retrieved
    if (loading) {
        return (
            <div className="text-2xl font-bold text-text-primary">Loading...</div>
        );
    }

    // Otherwise load form
    return (
        <AccountForm />
    );
}