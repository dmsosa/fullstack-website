import { Link } from "react-router";
import { Banner } from "../components/widgets/Banner";
import { websiteData } from "../data/website";

type AccesoProps = {
  variant: "acceso" | "registro";
};

function Acceso({ variant }: AccesoProps) {
  const page = websiteData.authData[variant];

  return (
    <article id={variant} className="section">
      <div className="container container-md">
        <Banner
          eyebrow={page.eyebrow}
          title={page.heroTitle}
          lead={page.lead}
        ></Banner>

        <div className="page-body prose">
          {page.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <p className="note">{page.note}</p>

        <Link to={page.cta.url} className="btn btn-dark mt-4">
          {page.cta.label}
        </Link>
      </div>
    </article>
  );
}

export default Acceso;
