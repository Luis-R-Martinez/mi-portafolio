"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const getYear = () => new Date().getFullYear();

const getServerYear = () => null;

export default function Footer() {

    const year = useSyncExternalStore(
        subscribe,
        getYear,
        getServerYear
    );

    return (
        <footer className="footer">

            © {year} Luis Martínez · Guatemala

        </footer>
    );
}