import HeroSection from "../components/hero/HeroSection";
import NewsPagination from "../components/cards/NewsPagination";
import { TextImage } from "../components/widgets/TextImage";
import { newsData } from "../data/news";
import register from "../assets/img/seven.webp"
import encuentranos from "../assets/img/one.webp"
import PartnerPagination from "../components/cards/PartnerPagination";
import { sociasDTOData } from "../data/socias";

function Home() {

  return (
    <>
        <HeroSection></HeroSection>
        <div className="position-relative mb-3">
          <TextImage topHeader={"Verificado"} title={"Encuéntranos"} lines={["Encuentra a la socia ideal para tus proyectos audiovisuales", "Nuestra misión es ayudarte."]} img={encuentranos}></TextImage>
        </div>
        <div className="position-relative mb-3">
         <TextImage topHeader={"Verificado"} title={"Hazte socia"} lines={["Descubre proyectos apasionantes para sacar partido a tu arte", "Nuestro programa de asociación te ayudará a sacar tu mejor versión"]} img={register}></TextImage>
        </div>
        <div className="container-md">
          <NewsPagination items={newsData}></NewsPagination>
        </div>
        {/* <PartnerPagination items={sociasDTOData}></PartnerPagination> */}
    </>
);
}

export default Home;