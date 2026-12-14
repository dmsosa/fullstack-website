import { newsData } from "../../data/news";
import { NewsCard } from "./NewsCard";

function NewsCarousel() {

  return (
    <>
        <div className="px-2 py-4 position-relative d-flex flex-md-column justify-content-center align-items-center">
            {newsData.map((item, index) => (
                <NewsCard key={item.url} news={item} index={index} />
            ))}
        </div>
    </>
);
}

export default NewsCarousel;
