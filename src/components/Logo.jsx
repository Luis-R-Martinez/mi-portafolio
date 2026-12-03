import Image from "next/image";

export default function Logo() {
    return (
        <>
            {/* contenedor de los logotipos */}

            <div className="logo-mark">

                <Image
                    src="/logo-black.png"
                    alt="LM"
                    width={640}
                    height={360}
                    className="logo-black"
                />

                <Image
                    src="/logo-white.png"
                    alt="LM"
                    width={640}
                    height={360}
                    className="logo-white"
                />

            </div>

            {/* nombre de la marca personal */}

            <span className="logo-name">
                Luis Martínez
            </span>
        </>
    );
}