import { useAuth0 } from "@auth0/auth0-react";
import { useUserContext } from "../../contexts/UserContext.tsx";
import NavBarLink from "./NavBarLink.tsx";
import { FaUserFriends, FaUser } from "react-icons/fa";
import { PiMountainsFill } from "react-icons/pi";
import { FaBucket } from "react-icons/fa6";
import SharedDrawer from "../shared/SharedDrawer.tsx";

/**
 * Renders the component necessary for the drawer navigation menu that will open and close 
 * upon clicking outside of it.
 * @param param0 - The states necessary for opening the drawer and closing it.
 * @returns Drawer component.
 */
export default function Drawer({ open, setOpen, darkMode }) {
    const { contextUser } = useUserContext();
    const { loginWithRedirect } = useAuth0();

    return (
        <SharedDrawer open={open} setOpen={setOpen} slideDirection="horizontal">
            <div className="flex flex-col h-full overflow-y-scroll bg-white p-12 gap-6 shadow-xl rounded-l-lg">
                <NavBarLink title="MOUNTAINS" darkMode={darkMode} url="/explore" sideBar={true} icon={PiMountainsFill} />
                <NavBarLink title="COMMUNITY" darkMode={darkMode} url="/community" sideBar={true} icon={FaUserFriends} />
                {
                    contextUser ? (
                        <>
                            <NavBarLink url="/bucketlist" darkMode={darkMode} title="BUCKETLIST" sideBar={true} icon={FaBucket} />
                            <NavBarLink url={`/profile/${1}`} darkMode={darkMode} title="PROFILE" sideBar={true} icon={FaUser}  />
                        </>
                    )
                    :
                    <div className="cursor-pointer text-text-primary text-xl font-semibold transition-colors duration-300 hover:text-primary-darker" onClick={() => loginWithRedirect()}>
                        SIGN IN/REGISTER
                    </div> 
                }
            </div>
        </SharedDrawer>
    );

}