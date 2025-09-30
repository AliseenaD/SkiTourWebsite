import { useMountains } from "../../hooks/useMountains.ts";
import { ScrollableProps } from "../../types/types.ts";
import LoadingScrollable from "./LoadingScrollable.tsx";
import MountainCard from "./MountainCard.tsx";

/**
 * Takes in information necessary for retrieving a list of mountains and generates a scrollable list of
 * those mountains. While the mountain list is still loading, it will render a list of loading cards.
 * @param param0 - The parameters necessary to pass to the useMountains hook to call for the list of mountains.
 * @returns Scrollable component.
 */
export default function Scrollable({ title, region, search, sortBy, limit, cursor }: ScrollableProps) {
    const { mountains, isLoading } = useMountains(limit, cursor, region, search, sortBy);
    
    // If mountains loading, render the LoadingScrollable
    if (isLoading) {
        return (
            <LoadingScrollable title={title} />
        )
    }

    // Otherwise renders scrollable
    return (
        <div className="my-12">
            <p className="mx-7 font-bold text-2xl text-text-primary">{title.toUpperCase()}</p>
            <div className="mt-7 px-7 flex gap-8 overflow-x-scroll">
            {
                mountains.map(mountain => (
                <MountainCard key={mountain.name} mountain={mountain} />
                ))
            }
            </div>
        </div>
    );
}