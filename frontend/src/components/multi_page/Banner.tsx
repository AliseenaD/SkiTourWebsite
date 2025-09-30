import { BannerProps } from "../../types/types";
import { useParallax } from "../../hooks/useParallax.ts";

/**
 * Takes in the information necessary to create a visual for a banner to be applied to pages.
 * @param param0 The title and the image necessary for the rendering of the banner.
 * @returns Banner component.
 */
export default function Banner({ title, image }: BannerProps) {
    const { scrollY, bannerRef } = useParallax();

    return (
        <div ref={bannerRef} className="relative h-[450px] w-full overflow-hidden">
            <div className="absolute inset-0 w-full h-[130%] will-change-transform" 
                style={{
                    transform: `translate3d(0, ${scrollY * 0.5}px, 0)`,
                }}>
                <img src={image} alt={title} className="object-cover object-right h-full w-full"/>
                <div className="absolute inset-0 bg-vignette"></div>
            </div>
            <div className="absolute inset-0 flex justify-left items-center z-10 will-change-transform"
                style={{
                    transform: `translate3d(0, -${scrollY * 0.2}px, 0)`,
                }}>
                <div className="w-3/4">
                    <p className="font-bold w-1/2 text-white text-3xl pl-14 md:text-center md:text-4xl md:pl-48 drop-shadow-lg">
                        {title}
                    </p>
                </div>
            </div>
        </div>
    );
}