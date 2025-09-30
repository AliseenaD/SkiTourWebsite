import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A hook meant to provide the logic for the parallax scrolling for the banner 
 * components.
 * @returns banneRef and scrollY states for scrolling.
 */
export const useParallax = () => {
    const bannerRef = useRef<HTMLDivElement>(null);
    const [scrollY, setScrollY] = useState<number>(0);
    const ticking = useRef<boolean>(false);

    /**
     * A function that uses a callback and sets the scrollY state to the correct
     * value depending on the position of the bannerRef. Optimizes the scrolling so that it does
     * not occur if banner is out of view.
     */
    const handleScroll = useCallback(() => {
        if (!ticking.current) {
            requestAnimationFrame(() => {
                // Only update banner if in the frame
                if (bannerRef.current) {
                    const rect = bannerRef.current.getBoundingClientRect();
                    const isVisible = rect.bottom >= 0 && rect.top <= window.innerHeight;
                    if (isVisible) {
                        setScrollY(window.scrollY);
                    }
                }
            })
            ticking.current = false;
        }
    }, []);  

    /**
     * Automatically mounts the handleScroll function to continuously.
     */
    useEffect(() => {   
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    return {
        bannerRef,
        scrollY
    };
};