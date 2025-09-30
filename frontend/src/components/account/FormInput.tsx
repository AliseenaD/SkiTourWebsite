import { FormInputProps } from "../../types/types";

export default function FormInput({ placeholder, icon: Icon, setFunction }: FormInputProps) {
    return (
        <div className="flex items-center border-[2px] bg-white rounded-md focus-within:border-blue-400">
            <div className="p-3 border-r-[2px]"><Icon color="#4471b3" size={20} /></div>
            <input className="px-2 w-full h-full bg-transparent outline-none" 
            placeholder={placeholder} type="text" required onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFunction(e.target.value)}></input>
        </div>
    );
}