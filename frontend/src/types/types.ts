import { IconType } from "react-icons/lib";

/**
 * The type that defines the information of the user that is kept within the context of the 
 * application.
 * @property {number} id - The ID of the user.
 * @property {string} name - The name of the user.
 * @property {string} picture - The profile photo of the user.
 */
export interface ContextUser {
    id: number;
    name: string;
    picture: string
}

/**
 * An interface that defines all of the properties of a user profile that is returned in a network response.
 * @property {number} id - The user ID.
 * @property {string} auth0Id - The Auth0ID of the user.
 * @property {string} email - The email of the user.
 * @property {name} name - The name of the user.
 * @property {string} skierType - The skier type of the user.
 * @property {string} skierLevel - The skier level of the user.
 * @property {string} picture - The profile picture of the user.
 * @property {string} hometown = The hometown of the user.
 * @property {background} background - The background picture of the user's profile.
 */
export interface ResponseUser {
    name: string;
    id: number;
    email?: string;
    auth0Id: string;
    skierType: string | null;
    skierLevel: string | null;
    picture: string;
    hometown: string | null;
    background: string;
}

/**
 * An interface defining the props that will be passed to banner images.
 * @property {string} title - The title to include on the banner.
 * @property {string} image - The image to include as the background of the banner.
 */
export interface BannerProps {
    title: string;
    image: string;
}

/**
 * An interface defining the props passed to the navbar
 * @property {boolean} darkMode - Determines the positioning and darkening of the navBar if True.
 */
export interface NavBarProps {
    darkMode: boolean;
}

/**
 * An interface defining the objects that will be returned from mountain api queries.
 * @property {number} id - The ID of the mountain.
 * @property {string} name - The name of the mountain.
 * @property {string} location - The location of the mountain.
 * @property {string} pass - The pass of the mountain.
 * @property {string} picture - The picture associated with the mountain.
 * @property {string} region - The region of the mountain.
 * @property {number | null} average - The average rating of the mountain.
 * @property {number | null} trails - The number of trails the mountain has.
 * @property {number | null} area - The skiable area of the mountain.
 * @property {number | null} snowfall - The average yearly snowfall of the mountain.
 * @property {number | null} base - The base elevation of the mountain.
 * @property {number | null} summit - The summit elevation of the mountain.
 * @property {number | null} drop - The total vertical drop of the mountain.
 * @property {number | null} lifts - The total number of lifts on the mountain.
 * @property {object} _count - Contains the count of the number of reviews the mountain has.
 * @property {boolean} bucketListed - Shows whether or not the mountain has been bucketlisted by the user.
 */
export interface Mountain {
    id: number;
    name: string;
    location: string;
    pass: string;
    picture: string;
    region: string;
    average: number | null;
    trails: number | null;
    area: number | null;
    snowfall: number | null;
    base: number | null;
    summit: number | null;
    drop: number | null;
    lifts: number | null;
    _count: {
        reviews: number;
    }
}

/**
 * A type that describes the response from the server of each specific mountain
 * and its associated information, including the bucketListed information.
 * @property {Mountain} mountain - The mountain.
 * @property {boolean} bucketListed - The bucket listed information.
 */
export interface MountainInformation {
    mountain: Mountain;
    bucketListed: boolean;
}

/**
 * The props passed to each scrollable list of mountains.
 * @property {string} title - The title of the scrollable.
 * @property {string} region - The region to filter for.
 * @property {string} search - The search to filter for.
 * @property {sortBy} sortOrder - The order in which to sort the mountains.
 * @property {number} limit - The total number of mountains to present per page.
 * @property {number} cursor - The index to start listing mountains from.
 */
export interface ScrollableProps {
    title: string;
    region?: string;
    search?: string;
    sortBy?: string;
    limit: number; 
    cursor: number;
}

/**
 * A type defining the props passed to each mountain card.
 * @property {Mountain} mountain - The mountain to display information of.
 */
export interface MountainCardProps {
    mountain: Mountain;
}

/**
 * An interface defining the information that comes in the pagination 
 * object of the API response calls of paginated routes.
 * @property {boolean} hasNextPage - A boolean showing if there is another page or not.
 * @property {number} limit - The total number of data objects per page.
 * @property {string} nextCursor - The cursor index for the next page.
 */
export interface Pagination {
    hasNextPage: boolean;
    limit: number;
    nextCursor: string;
}

/**
 * A type describing the paginated network response object received 
 * for paginated API routes.
 * @property {Array<any>} data - The actual array of data passed back in the network response.
 * @property {Pagination} pagination - The pagination data associated with the call.
 */
export interface PaginatedNetworkResponse {
    data: Array<any>;
    pagination: Pagination
}

/**
 * The login/explore banner props
 * @property {string} image - The image to use for the banner.
 */
export interface LoginExploreProps {
    image: string;
}

/**
 * The parameters that will be passed to the BannerInfo component
 * that allows it to determine the text to show as well as the function to do
 * when the button within is clicked.
 * @property {string} text - The text to show.
 * @property {string} actionText - Text to have for the button.
 * @method action - The action to perform upon clicking of the button
 */
export interface BannerInfoProps {
    text: string;
    actionText: string;
    action: () => void;
}

/**
 * Defines the props that will be passed to the drawer component for the 
 * side navbar.
 * @property {boolean} open - The state in which if the drawer is open or not.
 * @method setOpen - Sets the open state.
 */
export interface DrawerProps {
    open: boolean;
    setOpen: () => void;
}

/**
 * Defines the props passed to the NavLink component.
 * @property {string} url - The URL to navigate to.
 * @property {string} title - The title of the link.
 * @property {boolean} sideBar - Determines if the links will be on sidebar nav or not.
 * @property {boolean} darkMode - Determines the coloring of the links
 * @property {IconType} icon - The icon to show by the title if there is one passed.
 */
export interface NavBarLinkProps {
    url: string;
    title: string;
    sideBar: boolean;
    darkMode: boolean;
    icon?: IconType;
}

/**
 * Define the props passed to each form input props.
 * @property {string} placeholder - The placeholder string for the input
 * @property {IconType} icon - The icon to show by the input.
 * @method setFunction - A function that will set the state for the input's value.
 */
export interface FormInputProps {
    placeholder: string;
    icon: IconType
    setFunction: (value: string) => void; 
}

/**
 * Define the props passed to each form select props.
 * @property {string} placeholder - The placeholder string for the input
 * @property {Array} values - The different options to present.
 * @property {IconType} icon - The icon to show by the input.
 * @method setFunction - A function that will set the state for the input's value.
 */
export interface FormSelectProps {
    placeholder: string;
    state: string;
    values: Array<string>;
    icon: IconType
    setFunction: (value: string) => void; 
}

/**
 * Defines the props passed to the MountainStat component to show
 * each individual stat of the mountain.
 * @property {number} value - The value of the stat.
 * @property {string} label - The label of the stat.
 * @property {boolean} feet - If feet should be displayed or not.
 */
export interface MountainStatProps {
    value: number;
    label: string;
    feet?: boolean;
}

/**
 * Defines the props passed to the SharedDrawer component.
 * @property {boolean} open - The state in which if the drawer is open or not.
 * @method setOpen - Sets the open state.
 * @property {React.ReactNode} children - The children to render within the drawer.
 * @property {string} slideDirection - The direction from which the drawer should slide in.
 */
export interface SharedDrawerProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    children: React.ReactNode;
    slideDirection: string;
}

/**
 * An interface that defines the props passed to the review component.
 * @property {number} id - The ID of the mountain to associate the review with.
 * @method handleClose - A function that will close the review form.
 */
export interface ReviewFormProps {
    id: number;
    handleClose: () => void;
}

/**
 * Props for the PhotoUpload component that allows users to upload photos.
 * @property {number} [maxImages] - The maximum number of images that can be uploaded.
 * @property {number} [maxSizeMB] - The maximum size of each image in megabytes.
 * @property {string[]} [acceptedTypes] - The accepted MIME types for the images.
 * @property {function} onImagesChange - Callback function that is called when images are changed.
 * @property {string[]} [initialPreviews] - Initial image previews to display.
 * @property {string} [placeholder] - Placeholder text for the upload area.
 * @property {string} [error] - Error message to display if there is an issue with the upload.
 * @property {boolean} [disabled] - Whether the upload is disabled.
 * @property {string} [className] - Additional CSS classes for styling the component.
 */
export interface PhotoUploadProps {
  maxImages?: number;
  maxSizeMB?: number;
  acceptedTypes?: string[];
  onImagesChange: (images: File[], previews: string[]) => void;
  initialPreviews?: string[];
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}