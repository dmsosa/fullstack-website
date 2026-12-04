import hero from "../../assets/img/four.webp"
import Headings from "../widgets/Headings";

function NewsCarousel() {

  return (
    <>
        <div className="px-2 py-4 position-relative d-flex flex-md-column justify-content-center align-items-center">
            {newItems.map((item) => {
                <NewCard {...item}></NewCard>
            })}
        </div>
    </>
);
}

export default NewsCarousel;