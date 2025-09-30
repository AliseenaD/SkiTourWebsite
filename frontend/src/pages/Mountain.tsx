import { useParams } from "react-router-dom";
import NavBar from "../components/navbar/NavBar.tsx";
import MountainHeader from "../components/mountain/MountainHeader.tsx";

export default function Mountain() {
    const { id } = useParams();

    return (
        <>
            <NavBar darkMode={true} />
            <div className="md:mx-12 my-4">
                <MountainHeader id={id} />
            </div>
        </>
    );
}