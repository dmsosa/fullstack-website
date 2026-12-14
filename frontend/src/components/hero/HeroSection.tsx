import { Link } from "react-router";
import { websiteData } from "../../data/website";
import CurrentTime from "../widgets/CurrentTime";
import Headings from "../widgets/Headings";

function HeroSection() {
  const home = websiteData.routesData.home;

  return (
    <>
        <section id="hero" className="hero-section section py-5">
            <div className="hero-text-info">
                <span className="text-uppercase">{home.heroTagline}</span>
                <CurrentTime></CurrentTime>
            </div>
            <div className="position-relative container-fluid d-flex flex-column flex-md-row justify-content-end align-items-end h-100 py-5">
                <div className="row py-5">
                    <div className="hero-text col col-12 col-md-6 shadow-md">
                        <Headings
                        clazz="shadow-md text-light"
                        lines={home.heroLines ?? []}
                        size={1}
                        >
                        </Headings>
                        <Headings
                        lines={home.heroSubtitleLines ?? []}
                        size={3}
                        clazz="text-lightshadow-md mb-5"
                        >
                        </Headings>
                        {home.callToAction && (
                          <div className="d-flex align-items-center justify-content-end px-4">
                            <Link to={home.callToAction.url} className="btn btn-primary fs-1">
                                {home.callToAction.label}
                            </Link>
                          </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    </>
);
}

export default HeroSection;
