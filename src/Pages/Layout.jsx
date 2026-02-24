import React from "react";
import { Header } from "../Componantes/header";
import { Footer } from "../Componantes/footer";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../Componantes/Scrolltoup";
import { Icons } from "./icons";



function Layout() {
    return (
        <>
            <ScrollToTop />
            <Header />
            <Icons />
            <div className="overflow-hidden">
                <Outlet />
            </div>
            <Footer />
        </>
    )
}
export { Layout }

