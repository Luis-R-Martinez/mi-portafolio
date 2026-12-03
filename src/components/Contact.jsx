import Footer from "./Footer";

const correo = "rmartinez@lrmartinez.com";
const telefono = "+50259270517";
const whatsapp = "50259270517";
const github = "https://github.com/Luis-R-Martinez";

export default function Contact() {
    return (
        <section id="contacto">

            <div className="inner contact">

                {/* presentación de la sección */}

                <p className="eyebrow">
                    Contacto
                </p>

                <h2>
                    Hablemos de tu proyecto.
                </h2>

                <p>
                    Cuéntame qué necesitas y revisemos cómo
                    podemos llevarlo a cabo.
                </p>



                {/* medios de contacto */}

                <div className="actions">

                    <a
                        href={`https://wa.me/${whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn primary"
                    >
                        WhatsApp
                    </a>

                    <a
                        href={`mailto:${correo}`}
                        className="btn"
                    >
                        Enviar correo
                    </a>

                    <a
                        href={`tel:${telefono}`}
                        className="btn"
                    >
                        Llamar
                    </a>

                    {github ? (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                        >
                            GitHub
                        </a>
                    ) : (
                        <button
                            type="button"
                            className="btn"
                            disabled
                        >
                            GitHub
                        </button>
                    )}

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

            {/* pie de página */}

            <Footer />

        </section>
    );
}