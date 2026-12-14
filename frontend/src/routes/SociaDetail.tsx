import { Link, useParams } from "react-router";
import { Badge } from "react-bootstrap";
import { Banner } from "../components/widgets/Banner";
import { sociasData } from "../data/socias";
import NotFound from "./NotFound";

function SociaDetail() {
  const { sociaId } = useParams();
  const socia = sociasData.find((item) => item.id === sociaId);

  if (!socia) {
    return <NotFound />;
  }

  return (
    <article id="socia-detalle" className="section">
      <div className="container container-lg">
        <Banner
          eyebrow={socia.categoria}
          title={socia.nombre}
          lead={socia.especialidad}
        ></Banner>

        <div className="row g-5 align-items-start">
          <div className="col-md-5">
            <figure className="detail-figure">
              <img src={socia.imageUrl} alt={`Retrato de ${socia.nombre}`} />
            </figure>
          </div>
          <div className="col-md-7">
            <div className="prose">
              <p>{socia.bio}</p>
            </div>
            <div className="contact-grid mt-4">
              <div className="contact-grid__item">
                <span className="eyebrow">Ciudad</span>
                <span className="contact-grid__value">
                  {socia.ciudad}, {socia.pais}
                </span>
              </div>
              <div className="contact-grid__item">
                <span className="eyebrow">Disponibilidad</span>
                <span className="contact-grid__value">
                  <Badge bg={socia.disponible ? "dark" : "secondary"}>
                    {socia.disponible ? "Disponible" : "No disponible"}
                  </Badge>
                </span>
              </div>
            </div>
          </div>
        </div>

        <section>
          <Banner
            variant="section"
            eyebrow="Trayectoria"
            title="Proyectos destacados"
          ></Banner>
          <ul className="project-list">
            {socia.proyectosDestacados.map((project) => (
              <li key={project}>{project}</li>
            ))}
          </ul>
        </section>

        <section>
          <Banner
            variant="section"
            eyebrow="Contacto"
            title="Hablemos"
            lead={
              socia.disponible
                ? "Disponible para nuevos proyectos y colaboraciones."
                : "Actualmente sin disponibilidad para nuevos proyectos."
            }
          ></Banner>
          <div className="d-flex flex-wrap gap-2">
            <a href={`mailto:${socia.emailContacto}`} className="btn btn-dark">
              Escribir un correo
            </a>
            {socia.portfolioUrl && (
              <a
                href={socia.portfolioUrl}
                className="btn btn-outline-dark"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver portfolio
              </a>
            )}
            <Link to="/socias" className="btn btn-link px-0">
              Volver al directorio
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

export default SociaDetail;
