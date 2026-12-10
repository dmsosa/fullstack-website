import CurrentTime from "../widgets/CurrentTime";
import Headings from "../widgets/Headings";

function HeroSection() {

  return (
    <>
        <section id="hero" className="hero-section section py-5">
            <div className="hero-text-info">
                <span className="text-uppercase">Una nueva perspectiva</span>
                <CurrentTime></CurrentTime>
            </div>
            <div className="position-relative container-fluid d-flex flex-column flex-md-row justify-content-end align-items-end h-100 py-5">
                <div className="row py-5">
                    <div className="hero-text col col-12 col-md-6 shadow-md">
                        <Headings
                        clazz="shadow-md text-light"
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
                        size={3}
                        clazz="text-lightshadow-md mb-5"
                        >
                        </Headings>
                        <div className="d-flex align-items-center justify-content-end px-4">
                        <button className="btn btn-primary fs-1">
                            Comenzar
                        </button>
                        </div>
                    </div>
                </div>
                <a className="overlay-tip d-block anchor-wrapper text-decoration-none px-4 py-5 overlay" href="/socias"></a>
            </div>
        </section>
    </>
);
}

export default HeroSection;