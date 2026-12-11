import { websiteData } from "../../data/website";
import DsNavbar from "./DsNavbar";
import { useState } from "react";
import NavbarModal from "./NavbarModal";


function Header() {
    const [show, setShow] = useState(true);
    const { navRoutes } = websiteData;

    return (
        <>        
        <header className="header" id="app-header">
            <DsNavbar routes={navRoutes} showMenu={show} onToggle={() => setShow(!show)}></DsNavbar>
        </header>
        {/* <NavbarModal modalShow={show} setShow={setShow}></NavbarModal> */}
        </>
    );
}

export default Header;