import NewsPagination from "../components/cards/NewsPagination";
import { TextImage } from "../components/widgets/TextImage";
import { newsData } from "../data/news";
import register from "../assets/img/seven.webp"
import encuentranos from "../assets/img/one.webp"
import { websiteData } from "../data/website";
import { HeadingParagraph } from "../components/widgets/HeadingParagraph";
import history from "../assets/img/eight.webp"
import { BannerContent } from "../components/widgets/BannerContent";
import { Table } from "react-bootstrap";

function About() {
    const aboutData = websiteData.routesData["about"]
    return (
        <>
            <section id="about" className="section">
                <BannerContent img={history} title={""} size={1} imgCaption={"Creemos que las buenas películas necesitan tiempo: tiempo para ser investigadas, rodadas, montadas y dialogadas con el público en sala."}></BannerContent>
                <div className="container container-sm">
                <HeadingParagraph className="mt-5" title={"Nuestra historia"} size={1} desc={aboutData.paragraphs[0]}></HeadingParagraph>
                <HeadingParagraph className="mt-5" title={"La junta"} size={2} desc={aboutData.paragraphs[1]}></HeadingParagraph>
                <div className="wrapped-content px-4">
                    <Table hover striped responsive size="lg">
                        <thead>
                            <tr>
                                <th>Cargo</th>
                                <th>Nombre</th>
                                <th>Ciudad</th>
                                <th>Contexto</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                aboutData.workers!.map((worker: any) => (
                                <tr>
                                    <td>{worker.cargo}</td>
                                    <td>{worker.nombre}</td>
                                    <td>{worker.ciudad}</td>
                                    <td>{worker.contexto}</td>
                                </tr>
                                ))
                            }
                        </tbody>
                    </Table>
                </div>
                <p>{aboutData.paragraphs[2]}</p>
                <hr />
                <HeadingParagraph title={"Nuestra misión"} size={2} desc={aboutData.paragraphs[3]}></HeadingParagraph>
                <HeadingParagraph title={"Estatutos"} size={2} desc={aboutData.paragraphs[4]}></HeadingParagraph>
                <HeadingParagraph title={"Estatutos"} size={3} desc={aboutData.paragraphs[5]}></HeadingParagraph>
                <HeadingParagraph title={"Estatutos"} size={3} desc={aboutData.paragraphs[6]}></HeadingParagraph>
                <HeadingParagraph title={"Estatutos"} size={3} desc={aboutData.paragraphs[7]}></HeadingParagraph>        
            </div>
            </section>
            <section id="about-related" className="section"></section>
        </>
    );
}

export default About;