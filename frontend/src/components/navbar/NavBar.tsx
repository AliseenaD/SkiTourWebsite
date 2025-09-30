import { Link } from "react-router-dom";
import { useUserContext } from "../../contexts/UserContext.tsx";
import Logo from "../../images/Logo.tsx";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import Drawer from "./Drawer.tsx";
import ProfilePic from "./ProfilePic.tsx";
import NavBarLink from "./NavBarLink.tsx";
import { NavBarProps } from "../../types/types.ts";

/**
 * Responsible for creating the NavBar component to be used throughout the application.
 * Adjusts its content depending on whether user is logged in and contextUser is not null as well as
 * window size.
 * @returns NavBar component.
 */
export default function NavBar({ darkMode=false }: NavBarProps) {
    const { contextUser } = useUserContext();
    const { loginWithRedirect } = useAuth0();
    const [menu, setMenu] = useState<boolean>(false);

    /**
     * Sets the menu state to false whenever the window width grows to medium sized
     * screens.
     */
    useEffect(() => {
        /**
         * Sets the menu to false.
         */
        const handleResize = () => {
            if (window.innerWidth > 767) {
                setMenu(false);
            } 
        };
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        }
    }, []);

    return (
        <div className={`${darkMode ? 'relative' : 'absolute'} top-0 left-0 w-full px-4 z-20`}>
            <div className="flex justify-between items-center">
                <Logo darkMode={darkMode} />
                <button 
                        onClick={() => setMenu(!menu)} 
                        className="flex flex-col gap-1.5 bg-transparent p-2 md:hidden"
                        aria-label="Toggle menu"
                    >
                        <div className={`w-8 h-1 ${darkMode ? 'bg-text-primary' : 'bg-white'} rounded-lg`}></div>
                        <div className={`w-8 h-1 ${darkMode ? 'bg-text-primary' : 'bg-white'} rounded-lg`}></div>
                        <div className={`w-8 h-1 ${darkMode ? 'bg-text-primary' : 'bg-white'} rounded-lg`}></div>
                    </button>
                <div className="hidden md:flex justify-around items-center gap-8 text-white font-semibold text-xl">
                    <NavBarLink title="MOUNTAINS" darkMode={darkMode} url="/explore" sideBar={false} />
                    <NavBarLink title="COMMUNITY" darkMode={darkMode} url="/community" sideBar={false} />
                    { contextUser ? (
                        <>
                            <NavBarLink url="/bucketlist" darkMode={darkMode} title="BUCKETLIST" sideBar={false} />
                            <Link to={`/profile/${contextUser.id}`}><ProfilePic darkMode={darkMode} /></Link>
                        </>
                    ) : <div className="cursor-pointer transition-[background-color] duration-300 hover:bg-text-primary bg-div-primary py-2 px-6 rounded-xl" onClick={() => loginWithRedirect()}>SIGN IN/REGISTER</div> 
                    }
                </div>
            </div>
            <Drawer open={menu} darkMode={darkMode} setOpen={setMenu} />
        </div>
    )
}