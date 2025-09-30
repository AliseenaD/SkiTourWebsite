import { Link } from "react-router-dom";
import { NavBarLinkProps } from "../../types/types";

/**
 * Renders what each navbar link will look like. Edits styling based on whether or not 
 * the side bar menu is up.
 * @param param0 - The url to route to, the title of the link, and whether the link is on the sidebar.
 * @returns NavBarLink component.
 */
export default function NavBarLink({ url, title, sideBar, darkMode, icon: Icon }: NavBarLinkProps) {
    return (
        <Link to={url} 
        className={`${sideBar || darkMode ? "text-text-primary hover:text-primary-darker" :  "text-white hover:text-gray-200"} text-xl font-semibold transition-colors duration-300 flex items-center gap-3`}>
            {Icon && <Icon color="#9b9c9c" className="w-7 h-7 flex-shrink-0" />}
            <p>{title}</p>
        </Link>
    );
}