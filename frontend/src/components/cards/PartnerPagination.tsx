import { useEffect, useState } from "react";
import { PartnerCard } from "./PartnerCard";
import { Pagination } from "react-bootstrap";
import { mockApiCall } from "../../utils";
import PaginationSkeleton from "../skeleton/PaginationSkeleton";
import ErrorMessage from "../widgets/ErrorMessage";
import type { SociaDTO } from "../../data/socias";

type PartnerPaginationProps = {
    items: SociaDTO[],
    itemsPerPage?: number,
}

export default function PartnerPagination({ items = [], itemsPerPage = 6 }: PartnerPaginationProps) {

  const [currentPage, setCurrentPage] = useState(0);
  const pageCount = Math.ceil(items.length / itemsPerPage);
  const lastPage = Math.max(pageCount - 1, 0);
  const visiblePage = Math.min(currentPage, lastPage);
  const startIndex = visiblePage * itemsPerPage;
  const visibleItems = items.slice(startIndex, startIndex + itemsPerPage);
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

  return loading ? <PaginationSkeleton></PaginationSkeleton> :
      error ? <ErrorMessage></ErrorMessage> :
      <div className="container container-lg" aria-label="Socias">
        <div className="partner-pagination mb-5 justify-content-center align-items-center d-flex flex-wrap gap-3">
            {
                visibleItems.length > 0 ? visibleItems.map((item) => (
                    <PartnerCard key={item.id} partner={item}></PartnerCard>
                ))
                :
                <p className="text-center fw-bold">No hay socias disponibles.</p>
            }
        </div>
      {pageCount > 1 && (
        <Pagination className="d-flex justify-content-center align-items-center gap-2 mb-5">
            <Pagination.Prev
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
      disabled={visiblePage === 0}>
                Anterior
            </Pagination.Prev>
            {Array.from({ length: pageCount }, (_, idx) => (
                <Pagination.Item
                    key={idx}
                    active={idx === visiblePage}
                    onClick={() => setCurrentPage(idx)}
                >
                    {idx + 1}
                </Pagination.Item>
                ))}
            <Pagination.Next
            onClick={() => setCurrentPage((p) => Math.min(p + 1, lastPage))}
      disabled={visiblePage === 0}>
                Siguiente
            </Pagination.Next>
        </Pagination>
      )}
    </div>
}
