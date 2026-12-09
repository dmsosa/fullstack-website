import { useEffect, useState } from "react";
import { mockApiCall } from "../utils";
import PaginationSkeleton from "../components/skeleton/PaginationSkeleton";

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
        <section id="encuentranos" className="hero-section section py-5">
            <div className="position-relative container-fluid">
                <PaginationSkeleton></PaginationSkeleton>
                <a className="overlay-tip d-block anchor-wrapper text-decoration-none px-4 py-5 overlay" href="/socias"></a>
            </div>
        </section>
    </>
);
}

export default Encuentranos;