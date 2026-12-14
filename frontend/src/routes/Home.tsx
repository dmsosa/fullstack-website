import HeroSection from "../components/hero/HeroSection";
import { TextImage } from "../components/widgets/TextImage";
import { Banner } from "../components/widgets/Banner";
import PartnerPagination from "../components/cards/PartnerPagination";
import { sociasDTOData } from "../data/socias";
import { websiteData } from "../data/website";

function Home() {
  const home = websiteData.routesData.home;
  const [primaryHighlight, ...secondaryHighlights] = home.highlights ?? [];

  return (
    <>
        <HeroSection />
        {primaryHighlight && (
          <div className="position-relative mb-3">
            <TextImage
              topHeader={primaryHighlight.topHeader}
              title={primaryHighlight.title}
              lines={primaryHighlight.lines}
              img={primaryHighlight.image}
              action={primaryHighlight.action}
            />
          </div>
        )}
        <div className="container container-lg">
          <Banner
            variant="section"
            eyebrow="Directorio"
            title="Perfiles destacados"
            lead="Una muestra del directorio de socias. Encuentra el perfil que encaje con tu próximo proyecto."
          ></Banner>
          <PartnerPagination items={sociasDTOData}></PartnerPagination>
        </div>
        {secondaryHighlights.map((highlight) => (
          <div key={highlight.title} className="position-relative mb-3">
            <TextImage
              topHeader={highlight.topHeader}
              title={highlight.title}
              lines={highlight.lines}
              img={highlight.image}
              action={highlight.action}
            />
          </div>
        ))}
    </>
);
}

export default Home;
