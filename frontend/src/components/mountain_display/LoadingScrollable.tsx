import LoadingCard from "./LoadingCard.tsx";

/**
 * Renders the scrollable component to show when mountains are loading.
 * @param param0 The title to display over the scrollable.
 * @returns LoadingScrollable.
 */
export default function LoadingScrollable({ title }) {
    const loadingArray = Array.from({ length: 10 }, (_, i) => i);

    return (
        <div className="my-12">
            <p className="mx-7 font-bold text-2xl text-text-primary">{title.toUpperCase()}</p>
            <div className="mt-7 px-7 flex gap-8 overflow-x-scroll">
            {
                loadingArray.map(index => (
                <LoadingCard key={index} />
                ))
            }
            </div>
        </div>
    ); 
}