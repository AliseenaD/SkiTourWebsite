import { FaUser, FaHome } from "react-icons/fa";
import { GiSkis } from "react-icons/gi";
import FormInput from "./FormInput.tsx";
import FormSelect from "./FormSelect.tsx";
import { IoMdPodium } from "react-icons/io";
import { useCreateAccount } from "../../hooks/useCreateAccount.ts";

/**
 * Renders the create account form necessary to register a new account with the server.
 * @returns Form component
 */
export default function Form() {
    const {
        backgrounds,
        setName,
        setHometown,
        skierType,
        setSkierType,
        skierLevel,
        setSkierLevel,
        background, 
        setBackground,
        photoInput,
        profilePreview,
        complete,
        isDragOver,
        handleDrop,
        handleDragLeave,
        handleDragOver,
        handleDivClick,
        handleFileChange,
        uploadProfile,
        loading,
        error
    } = useCreateAccount();
    const skierTypeValues = ["Skier", "Snowboarder"];
    const skierLevelValues = ["Beginner", "Intermediate", "Expert"];

    return (
        <form className="flex flex-col gap-4" onSubmit={uploadProfile}>
            <FormInput placeholder="Name" icon={FaUser} setFunction={setName} />
            <FormInput placeholder="Hometown" icon={FaHome} setFunction={setHometown} />
            <div className="flex w-full gap-2 justify-around">
                <FormSelect placeholder="Skier Type" values={skierTypeValues} setFunction={setSkierType} icon={GiSkis} state={skierType}></FormSelect>
                <FormSelect placeholder="Skier Level" values={skierLevelValues} setFunction={setSkierLevel} icon={IoMdPodium} state={skierLevel}></FormSelect>
            </div>
            <label className="text-div-primary text-xl font-semibold">PROFILE PICTURE</label>
            <div className={`border-3 border-dashed rounded-lg p-4 text-center cursor-pointer transition-all duration-300 ${
                isDragOver 
                    ? 'border-blue-500 bg-blue-100' :
                    error ? 'border-red-400 bg-red-50' 
                    : profilePreview 
                        ? 'border-green-400 bg-green-50' 
                    : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'
            }`} onClick={handleDivClick} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
                <div className="flex flex-col items-center gap-4">
                    {
                        error ? (
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl">
                                    <FaUser />
                                </div>
                                <p className="text-red-600 font-semibold">{error}</p>
                                <p className="text-sm text-gray-500">Click to change</p>
                            </div>
                        )
                        :
                        profilePreview ? (
                            <div className="flex flex-col items-center gap-4">
                                <img src={profilePreview} alt="Profile Preview" className="w-24 h-24 rounded-full object-cover object-center border-4 border-white shadow-lg"></img>
                                <p className="text-green-600 font-semibold">Image uploaded successfully!</p>
                                <p className="text-sm text-gray-500">Click to change</p>
                            </div>
                        )
                        : (
                            <>
                                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl">
                                    <FaUser />
                                </div>
                                <div className="text-gray-600">
                                    <p className="font-semibold">Click to upload or drag and drop</p>
                                    <p className="text-sm text-gray-500">PNG, JPG up to 5MB</p>
                                </div>
                            </>
                        )
                    }
                
                </div>
            </div>
            <input ref={photoInput} type="file" accept="image/*" onChange={handleFileChange} className="hidden"></input>
            <p className="text-div-primary text-xl font-semibold">PROFILE BACKGROUND</p>
            <div className="flex flex-wrap gap-2 md:justify-around">
                {
                    backgrounds.map(pic => (
                        <div key={pic} className={`w-[100px] h-[100px] flex-shrink-0 cursor-pointer duration-300 ${background === pic 
                        ? 'border-3 border-blue-400 rounded-lg ring-4 ring-blue-500 scale-105' 
                        : 'border-2 border-transparent rounded-lg hover:scale-102'}`}
                        onClick={() => setBackground(pic)}>
                            <img className="rounded-md h-full object-cover object-center" src={pic} alt="background"></img>
                        </div>
                    ))
                }
            </div>
            <button disabled={!complete} type="submit"
            className={`p-2 text-white text-lg font-medium rounded-lg duration-300 transition-colors ${!complete || loading ? 'bg-gray-500' : 'cursor-pointer bg-blue-500 hover:bg-blue-400'}`}>
                CREATE PROFILE
            </button>
        </form>
    );
}