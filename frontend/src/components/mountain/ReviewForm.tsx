import { FaStar } from "react-icons/fa6";
import { useMountainInfo } from "../../hooks/useMountainInfo.ts";
import { ReviewFormProps } from "../../types/types";
import FormInput from "../account/FormInput.tsx";
import { useState } from "react";

/**
 * Renders the review form component for a specific mountain.
 * @param param0 Review form props.
 * @returns ReviewForm component.
 */
export default function ReviewForm({ id, handleClose }: ReviewFormProps) {
    const { 
        text, 
        setText, 
        rating, 
        setRating, 
        handleFormSubmit, 
        formLoading, 
        formError 
    } = useMountainInfo(id);
    const [hoveredRating, setHoveredRating] = useState<number>(0);

    const closeReview = (event: React.MouseEvent) => {
        event.preventDefault();
        handleClose();
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        handleFormSubmit();
    };

    return (
        <form className="h-[400px] bg-white w-full border-[1px] border-secondary p-4" onSubmit={(event) => handleSubmit(event)}>
            <div className="flex flex-col gap-4 mx-auto md:w-4/5 w-full">
                <label className="text-2xl text-text-primary font-bold">Review</label>
                <textarea className="border-[1px] p-2 focus:outline-none" placeholder="Share you experience at the resort.. how were slopes, snow conditions, facilities, overall experience?" 
                onChange={(event) => setText(event.target.value)} 
                />
                <label className="text-2xl text-text-primary font-bold">Rating</label>
                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button onClick={() => setRating(star)} onMouseEnter={() => setHoveredRating(star)} onMouseLeave={() => setHoveredRating(0)} className="hover:color-red" key={star}>
                            <FaStar className={`transition-colors ${
                            star <= (rating || hoveredRating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`} size={25} />
                        </button>
                    ))}
                </div>
                <label className="text-2xl text-text-primary font-bold">Photos</label>
                
            </div>
            <div className="flex flex-col">
                <button className={`p-2 cursor-pointer ${formLoading ? "bg-secondary" : "bg-div-primary"} w-full md:w-3/5 mt-4 mx-auto text-white rounded-lg duration-300 hover:bg-primary-darker`} disabled={formLoading} type="submit">Submit</button>
                <button className="p-2 cursor-pointer bg-secondary text-white w-full md:w-3/5 mt-4 mx-auto rounded-lg duration-300 hover:bg-gray-500" onClick={(event) => closeReview(event)}>Cancel</button>
            </div>
        </form>
    );
}