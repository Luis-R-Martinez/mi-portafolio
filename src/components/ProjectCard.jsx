export default function ProjectCard({ proyecto }) {
    return (
        <article className="tile">

            {/* categoría del proyecto */}

            <small>{proyecto.categoria}</small>

            {/* información del proyecto */}

            <h3>{proyecto.titulo}</h3>

            <p>{proyecto.descripcion}</p>

            {/* tecnologías utilizadas */}

            <div className="tags">

                {proyecto.tecnologias.map(tecnologia => (

                    <span key={tecnologia}>
                        {tecnologia}
                    </span>

                ))}

            </div>

            {/* estado del proyecto */}

            <div className="project-status">
                <span className="status-dot"></span>
                {proyecto.estado}
            </div>

        </article>
    );
}