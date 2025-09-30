import BannerVideo from "../components/home/BannerVideo.tsx";
import LoginExplore from "../components/home/LoginExplore.tsx";
import Banner from "../components/multi_page/Banner.tsx";
import Footer from "../components/multi_page/Footer.tsx";
import Scrollable from "../components/mountain_display/Scrollable.tsx";
import NavBar from "../components/navbar/NavBar.tsx";
import BannerImage from "../images/homeImage.jpg";
import LoginImage from "../images/LoginExploreImage.jpg";
import { useUserLocation } from "../hooks/useUserLocation.ts";
import LoadingScrollable from "../components/mountain_display/LoadingScrollable.tsx";
import { memo } from "react";
import { useAuth0 } from "@auth0/auth0-react";

// Memoize the scrollables to check if any of the props to the scrollables change when location or region changes,
// if it doesn't, then reuse the memoized version
const MemoScrollable = memo(Scrollable);
const randomCursor = Math.floor(Math.random() * 80);

/**
 * Renders the home page and all of its associated components.
 * @returns Home page component.
 */
export default function Home() {
    const { loading, region } = useUserLocation();
    const { logout } = useAuth0();
    
    return (
        <>
            <NavBar />
            <Banner title="WHERE WINTER ADVENTURES BEGIN" image={BannerImage}/>
            <MemoScrollable title="discover resorts" limit={10} cursor={randomCursor}/>
            <LoginExplore image={LoginImage} />
            <MemoScrollable title="popular resorts" limit={10} cursor={0} sortBy="reviews" />
            <BannerVideo />
            {
                region ? <MemoScrollable title="resorts near you" limit={10} cursor={0} region={region}/>
                : loading ? <LoadingScrollable title="resorts near you" />
                : <MemoScrollable title="top rated resorts" limit={10} cursor={0} sortBy="ratings" />
            }
            <button onClick={() => logout()}>Logout</button>
            <Footer />
        </>
    )
}