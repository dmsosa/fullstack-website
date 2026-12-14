import { Banner } from "../components/widgets/Banner";
import { websiteData } from "../data/website";

function TerminosCondiciones() {
  const terms = websiteData.routesData["terms-conditions"];

  return (
    <article id="terminos-condiciones" className="section">
      <div className="container container-md">
        <Banner
          eyebrow={terms.eyebrow}
          title={terms.heroTitle}
          lead={terms.lead}
        ></Banner>

        <div className="page-body prose">
          {terms.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {terms.sections?.map((section, index) => (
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
          </section>
        ))}
      </div>
    </article>
  );
}

export default TerminosCondiciones;
