import { MountainStatProps } from "../../types/types";

/**
 * Renders an individual mountain stat.
 * @param param0 The value, label, and optional feet flag for the stat.
 * @returns MountainStat component.
 */
export default function MountainStat({ value, label, feet }: MountainStatProps) {
    return (
        <div className="w-[100px]">
            <p className="text-xl font-bold text-text-primary">{value.toLocaleString()}{feet ? "'" : ''}</p>
            <p className="text-xl font-light text-secondary">{label}</p>
        </div>
    );
}