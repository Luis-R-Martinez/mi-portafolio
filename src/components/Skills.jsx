import skills from "../data/skills";

export default function Skills() {
    return (
        <section id="tecnologias">

            <div className="inner">

                {/* presentación de la sección */}

                <p className="eyebrow">
                    Tecnologías
                </p>

                <h2>
                    Herramientas con las que trabajo.
                </h2>

                <p>
                    Tecnologías que utilizo y continúo aprendiendo
                    para desarrollar, implementar y mantener
                    soluciones de software.
                </p>

                {/* tarjetas de tecnologías */}

                <div className="grid">

                    {skills.map(skill => (

                        <article className="tile" key={skill.id}>

                            <small>{skill.categoria}</small>

                            <h3>{skill.titulo}</h3>

                            <p>{skill.descripcion}</p>

                            {/* etiquetas de tecnologías */}

                            <div className="tags">

                                {skill.tecnologias.map(tecnologia => (

                                    <span key={tecnologia}>
                                        {tecnologia}
                                    </span>

                                ))}

                            </div>

                        </article>

                    ))}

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