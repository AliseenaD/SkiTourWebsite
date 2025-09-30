import { useNavigate } from "react-router-dom";
import SkiVideo from "../../images/SkiVid.mp4";

/**
 * Renders the banner that has a video instead of an image.
 * @returns BannerVideo component
 */
export default function BannerVideo() {
    const navigate = useNavigate();

    return (
        <div className="w-full flex flex-col md:flex-row md:gap-4 items-center md:px-6">
            <div className="md:w-1/3 mx-auto flex flex-col justify-center mb-8 md:mb-0">
                <p className="text-text-primary font-bold text-2xl text-center">THE WORLD AT THE TIPS OF YOUR SKIS</p>
                <button className="text-text-primary w-1/2 mx-auto mt-4 border-text-primary border-[1.5px] py-1 px-2 rounded-md duration-300 hover:border-primary-darker hover:text-primary-darker font-semibold" 
                onClick={() => navigate("/explore")}>EXPLORE</button>
            </div>
            <video className="w-full md:mx-auto md:w-2/3 md:rounded-lg md:shadow-md object-center object-cover min-h-[350px]" autoPlay loop muted playsInline src={SkiVideo} />
        </div>
    );
}