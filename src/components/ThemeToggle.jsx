"use client";

import { useState, useEffect } from "react";

export default function ThemeToggle() {

    /* estado del tema */

    const [theme, setTheme] = useState(null);

    /* recuperar y aplicar el tema */

    useEffect(() => {

        const savedTheme = localStorage.getItem("theme");

        const currentTheme = theme ?? (
            savedTheme === "dark" ? "dark" : "light"
        );

        document.documentElement.dataset.theme = currentTheme;

        if (theme !== null) {
            localStorage.setItem("theme", theme);
        }

    }, [theme]);

    /* cambiar el tema actual */

    const toggleTheme = () => {

        const currentTheme = document.documentElement.dataset.theme;

        setTheme(currentTheme === "dark" ? "light" : "dark");

    };

    return (
        <button
            type="button"
            id="theme"
            onClick={toggleTheme}
            aria-label="Cambiar tema de color"
        >

            {/* icono de luna */}

            <svg
                className="moon"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
            </svg>

            {/* icono de sol */}

            <svg
                className="sun"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m4.93 4.93 1.42 1.42" />
                <path d="m17.65 17.65 1.42 1.42" />
                <path d="m4.93 19.07 1.42-1.42" />
                <path d="m17.65 6.35 1.42-1.42" />
            </svg>

        </button>
    );
}