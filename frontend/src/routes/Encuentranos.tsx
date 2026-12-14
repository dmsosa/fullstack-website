import { Link } from "react-router";
import { Banner } from "../components/widgets/Banner";
import PartnerPagination from "../components/cards/PartnerPagination";
import { sociasData, sociasDTOData } from "../data/socias";
import { websiteData } from "../data/website";

function Encuentranos() {
  const socias = websiteData.routesData.socias;
  const countries = new Set(sociasData.map((socia) => socia.pais)).size;
  const specialties = new Set(sociasData.map((socia) => socia.categoria)).size;

  return (
    <article id="encuentranos" className="section">
      <div className="container container-lg">
        <Banner
          eyebrow={socias.eyebrow}
          title={socias.heroTitle}
          lead={socias.lead}
        ></Banner>

        <div className="row g-5">
          <div className="col-lg-8 prose">
            {socias.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="col-lg-4">
            <div className="contact-grid">
              <div className="contact-grid__item">
                <span className="eyebrow">Perfiles</span>
                <span className="contact-grid__value">{sociasDTOData.length}</span>
              </div>
              <div className="contact-grid__item">
                <span className="eyebrow">Especialidades</span>
                <span className="contact-grid__value">{specialties}</span>
              </div>
              <div className="contact-grid__item">
                <span className="eyebrow">Países</span>
                <span className="contact-grid__value">{countries}</span>
              </div>
            </div>
          </div>
        </div>

        <section>
          <Banner
            variant="section"
            eyebrow="Directorio"
            title="Socias"
            lead="Explora los perfiles, especialidades y proyectos de la red europea de APPA."
          ></Banner>
          <PartnerPagination items={sociasDTOData}></PartnerPagination>
        </section>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 border-top my-5 py-4">
          <p className="mb-0 text-secondary">
            ¿Formas parte del sector audiovisual europeo?
          </p>
          <div className="d-flex flex-wrap gap-2">
            <Link to="/contacto" className="btn btn-dark">
              {socias.callToAction?.label ?? "Contactar"}
            </Link>
            <Link to="/acceso" className="btn btn-outline-dark">
              Acceder
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default Encuentranos;
