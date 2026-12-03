import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import NavbarTogglerSvg from "../widgets/NavbarTogglerSvg";
import { FaSearch } from "react-icons/fa";

function DsNavbar() {

  return (
    <Navbar expand="lg" className="bg-body-tertiary justify-content-lg-between">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-1">APPA</Navbar.Brand>
        <div className="d-flex justify-content-center align-items-center ms-auto me-5">
          <Nav.Link href="#home">
            <FaSearch></FaSearch>
          </Nav.Link>
          <Navbar.Toggle
          className="ms-2" aria-controls="basic-navbar-nav">
            <NavbarTogglerSvg></NavbarTogglerSvg>
          </Navbar.Toggle>
        </div>
        <Navbar.Collapse id="basic-navbar-nav" className="flex-grow-0">
          <Nav className="me-auto">
            <Nav.Link href="#link">Iniciar Sesión</Nav.Link>
            <Nav.Link href="#home">Encuéntranos</Nav.Link>
            <Nav.Link href="#link">Novedades</Nav.Link>
            <Nav.Link href="#link">Contacto</Nav.Link>
            <Nav.Link href="#home">Quiénes Somos</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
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
      </Container>
    </Navbar>
);
}

export default DsNavbar;