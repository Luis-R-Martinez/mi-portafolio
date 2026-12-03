import Image from "next/image";

export default function Hero() {
    return (
        <section id="inicio">

            <div className="inner hero">

                {/* presentación profesional */}

                <div className="hero-content">

                    <p className="eyebrow">
                        Desarrollador de Software Jr. / Freelance
                    </p>

                    <h1>
                        Software para necesidades reales.
                    </h1>

                    <p>
                        Soy Luis Martínez, estudiante de Ingeniería en
                        Sistemas en Guatemala. Trabajo en la creación de
                        sitios web, sistemas administrativos y automatización
                        de procesos, buscando que cada proyecto sea funcional,
                        seguro y fácil de utilizar.
                    </p>

                    {/* botones de navegación */}

                    <div className="actions">

                        <a href="#proyectos" className="btn primary">
                            Ver proyectos
                        </a>

                        <a href="#contacto" className="btn">
                            Hablemos
                        </a>

                    </div>

                </div>

                {/* fotografía personal */}

                <figure className="portrait">

                    <div className="portrait-image">

                        <Image
                            src="/foto.png"
                            alt="Retrato de Luis Martínez"
                            width={900}
                            height={1600}
                            className="portrait-photo"
                            priority
                        />

                    </div>

                    <figcaption>
                        Luis Martínez
                    </figcaption>

                </figure>

            </div>

            {/* desplazamiento a la siguiente sección */}

            <a href="#sobre-mi" className="section-link">

                <span>Desliza</span>

                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path d="M12 4v16" />
                    <path d="m6 14 6 6 6-6" />
                </svg>

            </a>

        </section>
    );
}