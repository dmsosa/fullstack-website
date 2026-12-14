import { Link } from "react-router";
import { Banner } from "../components/widgets/Banner";
import { websiteData } from "../data/website";

function NotFound() {
  const { title, message, cta } = websiteData.notFoundData;

  return (
    <article id="not-found" className="section">
      <div className="container container-md">
        <Banner eyebrow="Error 404" title={title} lead={message}></Banner>
        <Link to={cta.url} className="btn btn-dark">
          {cta.label}
        </Link>
      </div>
    </article>
  );
}

export default NotFound;
