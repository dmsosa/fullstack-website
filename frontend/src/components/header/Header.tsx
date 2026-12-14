import { websiteData } from "../../data/website";
import DsNavbar from "./DsNavbar";
import { useState } from "react";


function Header() {
    const [show, setShow] = useState(false);
    const { navRoutes, guestRoutes } = websiteData;

    return (
        <>
        <header className="header" id="app-header">
            <DsNavbar
              routes={navRoutes}
              guestRoutes={guestRoutes}
              showMenu={show}
              onToggle={() => setShow((current) => !current)}
              onNavigate={() => setShow(false)}
            ></DsNavbar>
        </header>
        </>
    );
}

export default Header;
