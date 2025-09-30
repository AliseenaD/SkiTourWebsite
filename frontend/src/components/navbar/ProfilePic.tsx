import { useUserContext } from "../../contexts/UserContext.tsx";
import { NavBarProps } from "../../types/types.ts";

/**
 * A component that renders in the profile picture of the user.
 * @returns ProfilePic component.
 */
export default function ProfilePic({ darkMode }: NavBarProps) {
    const { contextUser } = useUserContext();

    // If context user still loading
    if (!contextUser) {
        return (
            <div className="w-[40px] h-[40px] bg-gray-400 animate-pulse rounded-full"></div>
        );
    }

    return (
        <img className={`w-[40px] h-[40px] object-cover object-center rounded-full ${darkMode ? 'border-text-primary' : 'border-white'} border-2`} alt={contextUser.name} src={contextUser.picture}></img>
    );
}