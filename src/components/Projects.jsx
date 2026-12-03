import proyectos from "../data/proyectos";
import ProjectCard from "./ProjectCard";

export default function Projects() {
    return (
        <section id="proyectos">

            <div className="inner">

                {/* presentación de la sección */}

                <p className="eyebrow">
                    Proyectos
                </p>

                <h2>
                    Ideas que se convierten en soluciones.
                </h2>

                <p>
                    Una selección de proyectos personales en los que
                    aplico mis conocimientos de desarrollo de software,
                    automatización e infraestructura tecnológica.
                </p>

                {/* listado de proyectos */}

                <div className="grid">

                    {proyectos.map(proyecto => (

                        <ProjectCard
                            key={proyecto.id}
                            proyecto={proyecto}
                        />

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