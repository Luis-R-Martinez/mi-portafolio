const servicios = [
    {
        id: 1,
        categoria: "01 / desarrollo web",
        titulo: "Sitios web",
        descripcion: "Diseño y desarrollo de sitios web responsivos para profesionales, emprendimientos y negocios.",
        caracteristicas: [
            "Páginas informativas",
            "Portafolios profesionales",
            "Landing pages"
        ]
    },
    {
        id: 2,
        categoria: "02 / desarrollo de software",
        titulo: "Sistemas a medida",
        descripcion: "Desarrollo de aplicaciones adaptadas a las necesidades y procesos de cada negocio.",
        caracteristicas: [
            "Sistemas administrativos",
            "Gestión de información",
            "Bases de datos"
        ]
    },
    {
        id: 3,
        categoria: "03 / automatización",
        titulo: "Automatización de procesos",
        descripcion: "Implementación de soluciones que permitan reducir tareas repetitivas y mejorar los procesos operativos.",
        caracteristicas: [
            "Flujos automatizados",
            "Integración de APIs",
            "Notificaciones automáticas"
        ]
    }
];

export default function Services() {
    return (
        <section id="servicios">

            <div className="inner">

                {/* presentación de la sección */}

                <p className="eyebrow">
                    Servicios
                </p>

                <h2>
                    ¿En qué puedo ayudarte?
                </h2>

                <p>
                    Soluciones de software orientadas a las necesidades
                    de profesionales, emprendimientos y negocios,
                    con un enfoque práctico y personalizado.
                </p>

                {/* listado de servicios */}

                <div className="grid">

                    {servicios.map(servicio => (

                        <article className="tile" key={servicio.id}>

                            <small>{servicio.categoria}</small>

                            <h3>{servicio.titulo}</h3>

                            <p>{servicio.descripcion}</p>

                            {/* características del servicio */}

                            <ul className="service-list">

                                {servicio.caracteristicas.map(caracteristica => (

                                    <li key={caracteristica}>
                                        {caracteristica}
                                    </li>

                                ))}

                            </ul>

                        </article>

                    ))}

                </div>

                {/* llamada a la acción */}

                <div className="actions">

                    <a href="#contacto" className="btn primary">
                        Solicitar información
                    </a>

                </div>

            </div>

            {/* regresar al inicio */}

            <a href="#inicio" className="section-link">

                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path d="M12 20V4" />
                    <path d="m6 10 6-6 6 6" />
                </svg>

                <span>Volver al inicio</span>

            </a>

        </section>
    );
}