# 🖼️ 22/100 ChipsInput Component

Многофункциональный компонент для работы с тегами (чипами) в React + TypeScript с поддержкой SASS. Реализовано в рамках челленджа **"100 проектов"**.

## ✨ Возможности

-   Добавление чипов в поле ввода
-   Удаление чипов кнопкой
-   Стилизация: primary / secondary
-   Кастомные иконки для чипов
-   Поддержка события `onChange`

## 📦 Установка

```bash
# 1. Клонируй репозиторий
git clone https://github.com/dmitrychervochkin/22-chips.git

# 2. Перейди в папку проекта
cd 22-chips

# 3. Установи зависимости
npm install

# 4. Запусти в dev-режиме
npm run dev
```

## 🚀 Использование

```tsx
import React from "react";
import { ChipsInput, Chip } from "./ChipsInput";
import { Star } from "lucide-react";
import "./ChipsInput.scss";

export default function App() {
    const handleChipsChange = (chips: Chip[]) => {
        console.log("Текущий список чипов:", chips);
    };

    return (
        <div
            style={{
                maxWidth: 500,
                margin: "40px auto",
                fontFamily: "sans-serif",
            }}
        >
            <h2>Пример ChipsInput</h2>
            <ChipsInput
                onChange={handleChipsChange}
                value={[
                    {
                        id: "1",
                        label: "Frontend",
                        variant: "primary",
                        icon: <Star size={14} />,
                    },
                    { id: "2", label: "Backend", variant: "secondary" },
                ]}
            />
        </div>
    );
}
```

## 📜 Props

| Prop       | Тип                       | Описание                              |
| ---------- | ------------------------- | ------------------------------------- |
| `value`    | `Chip[]`                  | Массив начальных чипов                |
| `onChange` | `(chips: Chip[]) => void` | Вызывается при изменении списка чипов |

### Тип `Chip`

```ts
interface Chip {
    id: string;
    label: string;
    variant?: "primary" | "secondary";
    icon?: React.ReactNode;
}
```

![Превью](./public/preview.mov)
