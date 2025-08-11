import React, { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import "./chip.scss";

export type ChipVariant = "primary" | "secondary";

export interface Chip {
    id: string;
    label: string;
    variant?: ChipVariant;
    icon?: React.ReactNode;
}

interface ChipsInputProps {
    value?: Chip[];
    onChange?: (chips: Chip[]) => void;
}

export const ChipInput: React.FC<ChipsInputProps> = ({ value = [], onChange }) => {
    const [chips, setChips] = useState<Chip[]>(value);
    const [inputValue, setInputValue] = useState("");

    const handleAddChip = (label: string) => {
        if (!label.trim()) return;
        const newChip: Chip = {
            id: Date.now().toString(),
            label: label.trim(),
            variant: Math.random() > 0.5 ? "primary" : "secondary",
        };
        const updated = [...chips, newChip];
        setChips(updated);
        onChange?.(updated);
        setInputValue("");
    };

    const handleRemoveChip = (id: string) => {
        const updated = chips.filter((chip) => chip.id !== id);
        setChips(updated);
        onChange?.(updated);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleAddChip(inputValue);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    return (
        <div className="chips-input">
            {chips.map((chip) => (
                <div
                    key={chip.id}
                    className={`chip ${chip.variant || "primary"}`}
                >
                    {chip.icon && (
                        <span className="chip-icon">{chip.icon}</span>
                    )}
                    <span>{chip.label}</span>
                    <button
                        type="button"
                        onClick={() => handleRemoveChip(chip.id)}
                        className="chip-remove"
                    >
                        <X size={14} />
                    </button>
                </div>
            ))}
            <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className="chips-input-field"
                placeholder="Type and press Enter"
            />
        </div>
    );
};
