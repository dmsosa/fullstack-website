import HeroSection from "../components/hero/HeroSection";
import NewsPagination from "../components/hero/NewsPagination";
import { newsData } from "../data/news";

function Home() {

  return (
    <>
        <HeroSection></HeroSection>
        <NewsPagination items={newsData}></NewsPagination>
    </>
);
}

export default Home;