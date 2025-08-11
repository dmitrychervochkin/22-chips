import { Star } from "lucide-react";
import "./App.css";
import { ChipInput, type Chip } from "./components";

function App() {
    const handleChipsChange = (chips: Chip[]) => {
        console.log("Текущий список чипов:", chips);
    };

    return (
        <div className="app">
            <ChipInput
                onChange={handleChipsChange}
                value={[
                    {
                        id: "1",
                        label: "Chip primary with icon",
                        variant: "primary",
                        icon: <Star size={14} />,
                    },
                    {
                        id: "2",
                        label: "Chip secondary",
                        variant: "secondary",
                    },
                    {
                        id: "3",
                        label: "Chip primary",
                        variant: "primary",
                    },
                    {
                        id: "4",
                        label: "Chip secondary",
                        variant: "secondary",
                    },
                ]}
            />
        </div>
    );
}

export default App;
