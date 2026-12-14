import { Container, Nav, Navbar, NavDropdown, Offcanvas } from "react-bootstrap";
import { Link, NavLink } from "react-router";
import { FaSearch } from "react-icons/fa";
import NavbarTogglerSvg from "../widgets/NavbarTogglerSvg";
import { BrandLogo } from "../widgets/BrandLogo";
import type { TRoute } from "../../data/website/webdata";

type DsNavbarProps = {
  routes: TRoute[];
  guestRoutes: TRoute[];
  showMenu: boolean;
  onToggle: () => void;
  onNavigate: () => void;
};

function DsNavbar({ routes, guestRoutes, showMenu, onToggle, onNavigate }: DsNavbarProps) {
  return (
    <Navbar
      expand="lg"
      expanded={showMenu}
      onToggle={onToggle}
      className="bg-body-tertiary h-100"
    >
      <Container>
        <BrandLogo></BrandLogo>

        <Navbar.Offcanvas
          id="main-navbar"
          aria-labelledby="main-navbar-label"
          placement="end"
          className="bg-body-tertiary"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title id="main-navbar-label">
              <BrandLogo showImg={true}></BrandLogo>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="ms-auto px-md-4 py-md-5">
              {routes.map((route) => (
                <NavLink
                  key={route.url}
                  to={route.url}
                  end={route.url === "/"}
                  className="nav-link"
                  onClick={onNavigate}
                >
                  {route.label}
                </NavLink>
              ))}
              <NavDropdown title="Cuenta" id="account-dropdown" align="end">
                {guestRoutes.map((route) => (
                  <NavDropdown.Item key={route.url} as="div" className="p-0">
                    <Link to={route.url} className="dropdown-item" onClick={onNavigate}>
                      {route.label}
                    </Link>
                  </NavDropdown.Item>
                ))}
              </NavDropdown>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>

        <div className="d-flex align-items-center order-lg-3">
          <Link to="/socias" className="nav-link me-3" aria-label="Buscar socias">
            <FaSearch></FaSearch>
          </Link>
          <Navbar.Toggle aria-controls="main-navbar" aria-label="Abrir menú">
            <NavbarTogglerSvg></NavbarTogglerSvg>
          </Navbar.Toggle>
        </div>
      </Container>
    </Navbar>
  );
}

export default DsNavbar;
