import hero from "../../assets/img/four.webp"
import Headings from "../widgets/Headings";

function HeroSection() {

  return (
    <>
        <section id="hero" className="hero-section section animated">
            <div className="hero-main">
                <Headings
                lines={["APPA", "Audiovisual", "Europea"]}
                size={1}
                >
                </Headings>
                <button className="btn btn-outline-primary">
                    Encontrar socia
                </button>
                <div className="hero-date"></div>
            </div>
        </section>
    </>
);
}

export default HeroSection;