import hero from "../../assets/img/four.webp"
import Headings from "../widgets/Headings";

function HeroSection() {

  return (
    <>
        <section id="hero" className="hero-section section animated">
            <div className="hero-main px-4 py-5 hoverable">
                <img src={hero} alt="Hero image" className="hero-main-img" />
                <div className="ms-5">
                <Headings
                lines={["APPA", "Audiovisual", "Europea"]}
                size={1}
                uppercase={true}
                >
                </Headings>
                <div className="bg-body px-5 py-2 d-inline-block box-shadow">
                    <span>Encontrar socia</span>
                </div>
                </div>
                <div className="hero-date"></div>
                <a className="overlay-tip d-block anchor-wrapper text-decoration-none px-4 py-5 overlay" href="">
                </a>
            </div>
        </section>
    </>
);
}

export default HeroSection;