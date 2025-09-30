import { BannerInfoProps } from "../../types/types";

/**
 * Takes in information required to present the informatino on a banner
 * @param param0 text and the action necessary for the banner.
 * @returns BannerInfo component.
 */
export default function BannerInfo({ text, actionText, action }: BannerInfoProps) {

    return (
        <div className="text-left md:text-center mx-12 md:px-4 md:mx-24 text-text-primary">
            <p className="font-bold text-3xl">{text.toUpperCase()}</p>
            <div className="w-full flex justify-center">
                <button className="mt-4 border-text-primary border-[1.5px] py-1 px-2 rounded-md duration-300 hover:border-primary-darker hover:text-primary-darker font-semibold" 
                onClick={() => action()}>{actionText.toUpperCase()}</button>
            </div>
        </div>
    );
}