import { useNavigate } from "react-router-dom";
import { MountainCardProps } from "../../types/types";
import { FaStar } from "react-icons/fa6";

/**
 * Takes in a list of mountains and produces a visual of the mountain cards for those associated mountains.
 * Clicking any of the cards navigates to the mountain page of that associated mountain.
 * @param param0 - The mountain props to use the information of for the card.
 * @returns MountainCard component.
 */
export default function MountainCard({ mountain }: MountainCardProps) {
    const navigate= useNavigate();

    return (
        <div className="flex-col w-[200px] items-start flex-shrink-0 cursor-pointer" onClick={() => navigate(`/mountain/${mountain.id}`)}>
            <img className="w-full h-[200px] rounded-md shadow-lg duration-500 hover:drop-shadow-2xl" src={mountain.picture} alt={mountain.name}></img>
            <div className="mt-2">
                <div className="w-full flex gap-1 justify-between items-center">
                    <p className="text-text-primary text-lg font-semibold truncate">
                        {mountain.name}
                    </p>
                    <div className="flex gap-x-0.5 justify-between items-center">
                        <p className="text-text-primary font-bold">{mountain.average ? mountain.average : 0}</p>
                        <FaStar className="mb-0.5" color="#466183" />
                    </div>
                </div>
                <p className="mt-[-5px] text-secondary font-normal text-base truncate">{mountain.location}</p>
            </div>
        </div>
    );
}