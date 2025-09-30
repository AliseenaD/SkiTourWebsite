import { useParams } from "react-router-dom"
import NavBar from "../components/navbar/NavBar.tsx";

export default function Profile() {
    const { id } = useParams();

    return (
        <NavBar />
    )
}