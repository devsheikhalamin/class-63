
import { Outlet } from "react-router";
import NavbarPage from "../navbar-01/navbar-01";
import FooterPage from "../ui/Footer";

function FontLayout() {
    return (
        <>
            <NavbarPage />
            <Outlet />
            <FooterPage />
        </>
    );
}

export default FontLayout;