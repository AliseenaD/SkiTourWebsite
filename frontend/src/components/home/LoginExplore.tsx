import { useNavigate } from "react-router-dom";
import { LoginExploreProps } from "../../types/types.ts";
import BannerInfo from "./BannerInfo.tsx";
import { useAuth0 } from "@auth0/auth0-react";
import { useParallax } from "../../hooks/useParallax.ts";
import { useAuthToken } from "../../contexts/AuthTokenContext.tsx";

/**
 * Renders the banner that displays information regarding logging in or
 * navigating to the explore page, depending on whether or not the user is logged in.
 * @param param0 - The image to display.
 * @returns LoginExplore component.
 */
export default function LoginExplore({ image }: LoginExploreProps) {
    const { accessToken } = useAuthToken();
    const navigate = useNavigate();
    const { loginWithRedirect } = useAuth0();
    const { scrollY, bannerRef } = useParallax();

    return (
        <div className="w-full h-[400px] md:h-[500px] relative" ref={bannerRef}>
            <div className="w-full md:w-10/12 h-full relative md:rounded-lg overflow-hidden md:mx-auto">
                <div className="absolute top-[-150px] w-full h-[150%] will-change-transform" style={{
                    transform: `translate3d(0, ${scrollY * 0.1}px, 0)`,
                    backgroundImage: `url(${image})`,
                    backgroundPosition: 'center',
                    backgroundSize: 'cover'
                }}>
                </div>
            </div>
            <div className="absolute top-1/4 md:top-1/2 md:left-1/2 w-1/2 will-change-transform"
                 style={{
                     transform: `translate3d(0, - ${scrollY * 0.2}px, 0)`,
                 }}>
                {
                    accessToken ? 
                    (
                        <BannerInfo text="Explore the community" actionText="Explore" action={() => navigate('/community')} />
                    )
                    :
                    (
                        <BannerInfo text="Make your own tracks" actionText="Login/register" action={() => loginWithRedirect()} />
                    )
                }
            </div>
        </div>

        
    );
}