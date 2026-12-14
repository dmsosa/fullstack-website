import { Banner } from "../components/widgets/Banner";
import { websiteData } from "../data/website";

function About() {
  const about = websiteData.routesData.about;

  return (
    <article id="about" className="section">
      <div className="container container-lg">
        <Banner
          eyebrow={about.eyebrow}
          title={about.heroTitle}
          lead={about.lead}
          img={about.heroImage}
          imgCaption={about.heroCaption}
        ></Banner>

        <div className="page-body prose">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {about.sections?.map((section, index) => (
          <section key={section.title}>
            <Banner
              variant="section"
              eyebrow={`0${index + 1}`}
              title={section.title}
            ></Banner>

            <div className="prose">
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
            </div>

            {section.title === "La junta" && about.workers && (
              <div className="table-responsive mt-4">
                <table className="table table-minimal align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Cargo</th>
                      <th>Nombre</th>
                      <th>Ciudad</th>
                      <th>Contexto</th>
                    </tr>
                  </thead>
                  <tbody>
                    {about.workers.map((worker) => (
                      <tr key={`${worker.cargo}-${worker.nombre}`}>
                        <td>{worker.cargo}</td>
                        <td>{worker.nombre}</td>
                        <td>{worker.ciudad}</td>
                        <td>{worker.contexto}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}

export default About;
