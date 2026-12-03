import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
    title: "Luis Martínez | Desarrollador de Software",
    description: "Portafolio profesional de desarrollo de software y automatización de procesos."
};

export default function RootLayout({ children }) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body>

                <Header />

                {children}

            </body>
        </html>
    );
}