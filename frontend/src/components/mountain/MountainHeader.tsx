import { useMountainInfo } from "../../hooks/useMountainInfo.ts";
import { FaBucket } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import EpicLogo from "../../images/epic-logo.png";
import IconLogo from "../../images/Ikon-logo.png";
import MountainStat from "./MountainStat.tsx";
import { useUserContext } from "../../contexts/UserContext.tsx";
import ReviewForm from "./ReviewForm.tsx";
import SharedDrawer from "../shared/SharedDrawer.tsx";
import Drawer from "@mui/material/Drawer";

/**
 * A function that renders the header of the mountain card.
 * @param param0 The id of the mountain to display.
 * @returns MountainHeader component.
 */
export default function MountainHeader({ id }) {
    const { mountainInfo, reviewOpen, setReviewOpen } = useMountainInfo(id);
    const { contextUser } = useUserContext();
    if (!mountainInfo) {
        return (
            <div>Loading...</div>
        );
    }

    return (
        <div className="w-full md:rounded-xl bg-white p-8 flex flex-col md:flex-row">
            <div className="order-2 w-full md:w-2/3 flex flex-col md:px-6">
                <div className="flex w-full justify-between items-center">
                    <p className="text-3xl font-bold text-text-primary">{mountainInfo.mountain.name}</p>
                    <FaBucket className="cursor-pointer" size={30} color={mountainInfo.bucketListed ? '#4471b3' : '#9b9c9c'} />
                </div>
                <p className="text-xl font-light text-secondary">{mountainInfo.mountain.location.toUpperCase()}</p>
                <div className="w-full flex justify-between items-center">
                    <div className="flex gap-2 items-center">
                        <div className="flex gap-2 text-xl items-center font-bold text-text-primary">
                            <p>{mountainInfo.mountain.average ? mountainInfo.mountain.average : 0}</p>
                            <p>({mountainInfo.mountain._count.reviews} Reviews)</p>
                        </div>
                    </div>
                    <img src={mountainInfo.mountain.pass === 'Ikon' ? IconLogo : EpicLogo} alt="Logo" className="w-[75px]"></img>
                </div>
                <div className="flex mt-4 gap-4 md:gap-2 overflow-x-scroll md:flex-wrap w-full md:w-5/6">
                    {mountainInfo.mountain.trails && <MountainStat value={mountainInfo.mountain.trails} label="TRAILS" />}
                    {mountainInfo.mountain.area && <MountainStat value={mountainInfo.mountain.area} label="ACRES" />}
                    {mountainInfo.mountain.lifts && <MountainStat value={mountainInfo.mountain.lifts} label="LIFTS" />}
                    {mountainInfo.mountain.base && <MountainStat feet value={mountainInfo.mountain.base} label="BASE" />}
                    {mountainInfo.mountain.summit && <MountainStat feet value={mountainInfo.mountain.summit} label="SUMMIT" />}
                    {mountainInfo.mountain.drop && <MountainStat feet value={mountainInfo.mountain.drop} label="VERTICAL DROP" />}
                    {mountainInfo.mountain.snowfall && <MountainStat feet value={mountainInfo.mountain.snowfall} label="AVERAGE SNOWFALL" />}
                </div>
                <button onClick={() => setReviewOpen(true)} className="p-2 cursor-pointer bg-div-primary w-full md:w-4/5 mt-4 mx-auto text-white rounded-lg duration-300 hover:bg-primary-darker">
                    Review
                </button>
                <Drawer
                    anchor="top"
                    open={reviewOpen}
                    className="rounded-xl"
                    onClose={() => setReviewOpen(false)}
                >
                    <ReviewForm id={id} handleClose={() => setReviewOpen(false)} />
                </Drawer>
            </div>
            <img className="order-1 md:order-last mb-4 md:mb-0 h-[200px] md:h-[300px] rounded-md shadow-sm" src={mountainInfo.mountain.picture} alt={mountainInfo.mountain.picture}></img>
        </div>
    );
}