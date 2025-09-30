/**
 * A component meant to provide a visual for when a mountain card information is loading.
 * @returns LoadingCard component for when mountain card information is loading.
 */
export default function LoadingCard() {
    return (
        <div className="flex-col w-[200px] items-start flex-shrink-0 cursor-pointer">
            <div className="w-full h-[200px] bg-gray-200 rounded-md animate-pulse"></div>
            <div className="mt-2 w-full">
                <div className="w-full flex gap-1 justify-between items-center">
                    <div className="h-5 bg-gray-200 rounded animate-pulse flex-1 mr-4"></div>
                    <div className="flex gap-x-0.5 justify-between items-center">
                        <div className="h-4 w-6 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                </div>
                <div className="mt-1 h-4 bg-gray-200 rounded animate-shimmer w-3/4"></div>
            </div>
        </div>
    );
}