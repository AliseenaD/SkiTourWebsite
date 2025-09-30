import Background from "../../images/AccountBackground.jpg";
import Form from "./Form.tsx";

/**
 * Renders the form and accompanying title for the create account page.
 * @returns AccountForm component.
 */
export default function AccountForm() {
    return (
        <div className="flex flex-col md:flex-row h-screen">
            <img className="w-full h-1/2 md:w-3/5 object-cover object-center md:h-full" src={Background} alt="Background" />
            <div className="bg-background-color w-full md:w-2/5 md:rounded-r-xl z-10">
                <div className="p-8 flex flex-col w-full gap-8 md:h-1/2 justify-between">
                    <p className="text-div-primary font-bold text-3xl w-full">ONE LAST THING...</p>
                    <Form />
                </div>
            </div>
        </div>
    );
}