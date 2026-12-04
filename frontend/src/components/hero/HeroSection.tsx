import hero from "../../assets/img/hero.png"
import CurrentTime from "../widgets/CurrentTime";
import Headings from "../widgets/Headings";

function HeroSection() {

  return (
    <>
        <section id="hero" className="hero-section section animated position-relative">
            <img src={hero} alt="Hero image" className="hero-main-img" />
            <div className="hero-text mt-auto mb-3 mx-auto">
                <Headings
                lines={["Encuentra a la", "socia ideal para", "tu arte."]}
                size={1}
                >
                </Headings>
                <Headings
                lines={[
                    "Nuestros pensamientos artísticos reflejan",
                    "la realidad de nuestra sociedad, nosotros nos ocupamos de",
                    "llevarlos a su mejor versión."
                ]}
                size={2}
                clazz="text-body-secondary"
                >
                </Headings>
                <button className="btn btn-primary">
                    <h3>Comenzar</h3>
                </button>
            </div>
            <div className="hero-text-info">
                <span className="text-uppercase">Una nueva perspectiva</span>
                <CurrentTime></CurrentTime>
            </div>
            <a className="overlay-tip d-block anchor-wrapper text-decoration-none px-4 py-5 overlay" href="">
            </a>
        </section>
    </>
);
}

export default HeroSection;