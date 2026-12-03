"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

/* opciones de navegación */

const links = [
    { id: "inicio", nombre: "Inicio" },
    { id: "sobre-mi", nombre: "Sobre mí" },
    { id: "tecnologias", nombre: "Tecnologías" },
    { id: "proyectos", nombre: "Proyectos" },
    { id: "servicios", nombre: "Servicios" },
    { id: "contacto", nombre: "Contacto" }
];

export default function Header() {

    /* estados del encabezado */

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("inicio");

    /* controlar la apertura del menú */

    const toggleMenu = () => {
        setMenuOpen(prev => !prev);
    };

    /* cerrar el menú al seleccionar una sección */

    const handleNavigation = (id) => {
        setActiveSection(id);
        setMenuOpen(false);
    };

    /* detectar la sección visible */

    useEffect(() => {

        const main = document.querySelector("main");

        if (!main) return;

        const sections = main.querySelectorAll("section[id]");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                root: main,
                rootMargin: "-15% 0px -70% 0px",
                threshold: 0
            }
        );

        sections.forEach(section => {
            observer.observe(section);
        });

        return () => observer.disconnect();

    }, []);

    return (
        <header>

            {/* logotipo */}

            <a
                href="#inicio"
                className="logo"
                aria-label="LM - Inicio"
                onClick={() => handleNavigation("inicio")}
            >
                <Logo />
            </a>

            {/* navegación principal */}

            <nav
                id="nav"
                className={menuOpen ? "open" : ""}
                aria-label="Navegación principal"
            >
                {links.map(link => (
                    <a
                        key={link.id}
                        href={`#${link.id}`}
                        className={
                            activeSection === link.id
                                ? "active"
                                : ""
                        }
                        aria-current={
                            activeSection === link.id
                                ? "location"
                                : undefined
                        }
                        onClick={() => handleNavigation(link.id)}
                    >
                        {link.nombre}
                    </a>
                ))}
            </nav>

            {/* botón del menú móvil */}

            <button
                type="button"
                id="menu"
                className="menu"
                aria-expanded={menuOpen}
                aria-controls="nav"
                onClick={toggleMenu}
            >
                {menuOpen ? "Cerrar" : "Menú"}
            </button>

            {/* botón para cambiar el tema */}

            <ThemeToggle />

        </header>
    );
}