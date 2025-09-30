import { FormSelectProps } from "../../types/types";

export default function FormSelect({ placeholder, state, values, icon: Icon, setFunction }: FormSelectProps) {
    return (
        <div className="flex items-center border-[2px] bg-white rounded-md focus-within:border-blue-400 w-full">
            <div className="p-3 border-r-[2px]"><Icon color="#4471b3" size={20} /></div>
            <select className="text-secondary px-2 w-full h-full bg-transparent outline-none" value={state} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFunction(e.target.value)} required>
                <option value="">{placeholder}</option>
                {values.map(value => (
                    <option value={value} key={value}>{value}</option>
                ))}
            </select>
        </div>
    )
}