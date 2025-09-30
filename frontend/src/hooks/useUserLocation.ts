import { useCallback, useEffect, useState } from "react";

/**
 * A custom hook that checks the user's location from within the browser and sets their region 
 * based off of the coordinates found in that location upon initial page refresh.
 * @returns region, location, and loading states for use within the UI.
 */
export const useUserLocation = () => {
    const [region, setRegion] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [location, setLocation] = useState<{ 
        latitude: number;
        longitude: number;
    } | null>(null);

    /**
     * A function that gets the location of the user within the browser and sets
     * the location to those coordinates if geolocation is permitted, otherwise sets
     * location to null.
     */
    const getUserLocation = useCallback(async () => {
        setLoading(true);
        try {
            if (!navigator.geolocation) {
                console.log("Geolocation not permitted");
                setLocation(null);
                setRegion(null);
                return;
            }

            // If geolocation enabled get the location
            const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject);
            });
            const { latitude, longitude } = position.coords;
            const locatedRegion = identifyRegion(latitude, longitude);
            setRegion(locatedRegion);
            setLocation({ latitude, longitude });
        }
        catch (error) {
            console.error("Error getting user location", error);
            setLocation(null);
            setRegion(null);
        }
        finally {
            setLoading(false);
        }
    }, []);

    /**
     * A function that takes in a latitude and longitude and categorizes it
     * based on the regions that the ski resorts exist in.
     * @param lat - The latitude.
     * @param lng - The longitude.
     * @returns A string of the region or null if no match found.
     */
    const identifyRegion = (lat: number, lng: number): string | null => {
        const isNorthAmerica = lat >= 25 && lat <= 72 && lng >= -170 && lng <= -50;
        if (isNorthAmerica) {
            // Canada region
            if (lat >= 49) {
                return "Canada";
            }
            // United States regions
            if (lat >= 25 && lat < 49) {
                // American Northeast (Maine, Vermont, New Hampshire, Massachusetts, Connecticut, Rhode Island, New York, New Jersey, Pennsylvania)
                if (lng >= -80 && lng <= -66 && lat >= 39) {
                    return "Northeast";
                }
                
                // American Midatlantic (Virginia, West Virginia, Maryland, Delaware, DC area)
                if (lng >= -83 && lng <= -75 && lat >= 36 && lat < 42) {
                    return "Midatlantic";
                }
                
                // American Midwest (roughly -104 to -80 longitude, 36-49 latitude)
                if (lng >= -104 && lng <= -80 && lat >= 36) {
                    return "Midwest";
                }
                
                // American Rockies (Montana, Idaho, Wyoming, Colorado, Utah, northern New Mexico, northern Arizona)
                if (lng >= -115 && lng <= -104 && lat >= 31) {
                    return "Rockies";
                }
                
                // American West (Pacific states: California, Oregon, Washington, Nevada, southern Arizona)
                if (lng >= -125 && lng <= -115) {
                    return "West";
                }
            }
        }
        // Europe (roughly 35-71°N, -10-40°E)
        if (lat >= 35 && lat <= 71 && lng >= -10 && lng <= 40) {
            return "Europe";
        }
        
        // Asia (roughly 10-75°N, 40-180°E)
        if (lat >= 10 && lat <= 75 && lng >= 40 && lng <= 180) {
            return "Asia";
        }
        
        // Oceania/Australia (roughly -50 to -10°S, 110-180°E)
        if (lat >= -50 && lat <= -10 && lng >= 110 && lng <= 180) {
            return "Oceania";
        }
        
        // Default fallback - could be international waters, Antarctica, etc.
        return null;
    };
    
    /**
     * Automatically checks the user's location upon page load.
     */
    useEffect(() => {
        getUserLocation();
    }, [getUserLocation])

    return {
        location,
        loading,
        region
    };
};  