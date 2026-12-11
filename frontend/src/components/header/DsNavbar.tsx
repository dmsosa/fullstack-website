import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import NavbarTogglerSvg from "../widgets/NavbarTogglerSvg";
import { FaSearch } from "react-icons/fa";
import { BrandLogo } from "../widgets/BrandLogo";
import type { TRoute } from "../../data/website/webdata";
import { Link } from "react-router";

function DsNavbar({
  routes,
  showMenu,
  onToggle
} : { routes: TRoute[], showMenu: boolean, onToggle: React.MouseEventHandler<HTMLButtonElement> }) {

  return (
    <Navbar expand="lg" className="bg-body-tertiary justify-content-lg-between">
      <Container>
        <BrandLogo></BrandLogo>
        <div className="d-flex justify-content-between align-items-center">
          <Nav.Link href="#home" className="me-3">
            <FaSearch></FaSearch>
          </Nav.Link>
          <button
            type="button"
            aria-label="toggle navigation menu"
            className="navbar-toggler"
            onClick={onToggle}>
            <NavbarTogglerSvg></NavbarTogglerSvg>
          </button>
          <Navbar.Collapse>
            <Nav className="me-auto px-md-4 py-md-5">
              {routes.map((r) => (
                <Nav.Item>
                  <Link className="nav-link" to={r.url} key={r.label}>{r.label}</Link>
                </Nav.Item>
              ))}
              <NavDropdown title="Cuenta" id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/3.3">Ver perfil</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">
                  Buscar
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3.1">Editar Perfil</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4" className="text-danger">
                  Cerrar sesión
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
          <div className={`navbar-menu bg-body-tertiary text-body ${showMenu && "show"}`}>
            <Nav className="me-auto px-md-4 py-md-5">
              {routes.map((r) => (
                <Nav.Item>
                  <Link className="nav-link" to={r.url} key={r.label}>{r.label}</Link>
                </Nav.Item>
              ))}
              <NavDropdown title="Cuenta" id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/3.3">Ver perfil</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">
                  Buscar
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3.1">Editar Perfil</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4" className="text-danger">
                  Cerrar sesión
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </div>
        </div>
      </Container>
    </Navbar>
);
}

export default DsNavbar;