import { useEffect, useState } from "react";
import { mockApiCall } from "../utils";
import PaginationSkeleton from "../components/skeleton/PaginationSkeleton";
import PartnerPagination from "../components/cards/PartnerPagination";
import { sociasDTOData } from "../data/socias";
import { TextImage } from "../components/widgets/TextImage";
import { BannerContent } from "../components/widgets/BannerContent";

function Encuentranos() {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    mockApiCall()
      .then(() => {
        console.log("Completed mock api call");
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);
  return (
    <>
    
        <section id="encuentranos" className="section py-5">
            <BannerContent title="Confidencialidad, profesionalidad."></BannerContent>
            <div className="container container-lg">
                <PartnerPagination items={sociasDTOData}></PartnerPagination>
            </div>
        </section>
    </>
);
}

export default Encuentranos;