export default function About() {
    return (
        <section id="sobre-mi">

            <div className="inner split">

                {/* presentación personal */}

                <div>

                    <p className="eyebrow">
                        Sobre mí
                    </p>

                    <h2>
                        Tecnología, curiosidad y aprendizaje constante.
                    </h2>

                    <p>
                        Soy estudiante de Ingeniería en Sistemas y
                        desarrollador de software junior. Me interesa
                        comprender cómo funcionan las cosas y utilizar
                        la tecnología para resolver problemas cotidianos.
                    </p>

                    <p>
                        Actualmente desarrollo proyectos personales
                        relacionados con aplicaciones web, bases de datos,
                        automatización de procesos e infraestructura de
                        servidores.
                    </p>

                    <p>
                        Busco seguir creciendo profesionalmente mediante
                        proyectos reales, buenas prácticas y nuevos retos.
                    </p>

                </div>

                {/* información profesional */}

                <div className="facts">

                    <div className="fact">
                        <span>Nombre</span>
                        <strong>Luis Martínez</strong>
                    </div>

                    <div className="fact">
                        <span>Ubicación</span>
                        <strong>Guatemala</strong>
                    </div>

                    <div className="fact">
                        <span>Formación</span>
                        <strong>Ingeniería en Sistemas</strong>
                    </div>

                    <div className="fact">
                        <span>Perfil</span>
                        <strong>Desarrollador de Software Jr.</strong>
                    </div>

                    <div className="fact">
                        <span>Modalidad</span>
                        <strong>Freelance</strong>
                    </div>

                    <div className="fact">
                        <span>Enfoque</span>
                        <strong>Desarrollo y automatización</strong>
                    </div>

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