import { Banner } from "../components/widgets/Banner";
import { websiteData } from "../data/website";

type ContactDetail = {
  label: string;
  value: string;
  href?: string;
};

function Contacto() {
  const contact = websiteData.routesData.contact;
  const info = contact.contactInfo;

  const details: ContactDetail[] = info
    ? [
        {
          label: "Teléfono",
          value: info.phone,
          href: `tel:${info.phone.replace(/\s+/g, "")}`,
        },
        {
          label: "Correo general",
          value: info.email,
          href: `mailto:${info.email}`,
        },
        {
          label: "Prensa",
          value: info.pressEmail,
          href: `mailto:${info.pressEmail}`,
        },
        {
          label: "Dirección",
          value: info.address,
        },
        {
          label: "Horario",
          value: info.schedule,
        },
      ]
    : [];

  return (
    <article id="contacto" className="section">
      <div className="container container-lg">
        <Banner
          eyebrow={contact.eyebrow}
          title={contact.heroTitle}
          lead={contact.lead}
        ></Banner>

        <div className="row g-5">
          <div className="col-lg-7 prose">
            {contact.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {details.length > 0 && (
            <div className="col-lg-5">
              <div className="contact-grid">
                {details.map((detail) => (
                  <div className="contact-grid__item" key={detail.label}>
                    <span className="eyebrow">{detail.label}</span>
                    <span className="contact-grid__value">
                      {detail.href ? (
                        <a href={detail.href}>{detail.value}</a>
                      ) : (
                        detail.value
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {info && (
          <section>
            <Banner
              variant="section"
              eyebrow="Escríbenos"
              title="Canales directos"
              lead="Elige el canal adecuado y te responderemos en horario de oficina centroeuropeo."
            ></Banner>
            <div className="d-flex flex-wrap gap-2">
              <a href={`mailto:${info.email}`} className="btn btn-dark">
                Correo general
              </a>
              <a href={`mailto:${info.pressEmail}`} className="btn btn-outline-dark">
                Prensa
              </a>
              <a
                href={`tel:${info.phone.replace(/\s+/g, "")}`}
                className="btn btn-link px-0"
              >
                Llamar por teléfono
              </a>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

export default Contacto;
