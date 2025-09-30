import { SharedDrawerProps } from "../../types/types";

/**
 * Renders a shared drawer component that can be used across different parts of the application.
 * @param param0 Props passed to the drawer component.
 * @returns 
 */
export default function SharedDrawer({ open, setOpen, children, slideDirection }: SharedDrawerProps) {
    const preSlideTransition = slideDirection === "horizontal" ? "translate-x-full" : "translate-y-full";
    const postSlidetransition = slideDirection === "horizontal" ? "translate-x-0" : "translate-y-0";


    return (
        <div id="dialog-right" className="relative z-10" aria-labelledby="slide-over" role="dialog" onClick={() => setOpen(!open)}>
            <div className={`fixed inset-0 bg-gray-500 bg-opacity-75 transition-all ${open ? 
                "opacity-100 duration-500 ease-in-out visible" :
                "opacity-0 duration-500 ease-in-out invisible"
            }`}></div>
            <div className={open ? "fixed inset-0 overflow-hidden" : ""}>
                <div className="absolute inset-0 overflow-hidden">
                    <div className="pointer-events-none fixed max-w-full inset-y-0 right-0">
                        <div className={`pointer-events-auto relative w-full h-full transform transition ease-in-out duration-500 ${open ? postSlidetransition : preSlideTransition}`}
                        onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                        }}>
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}