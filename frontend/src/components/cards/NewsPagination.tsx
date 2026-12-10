import { useEffect, useState } from "react";
import { NewsCard } from "../widgets/NewsCard";
import type { News } from "../../types/news";
import { Pagination } from "react-bootstrap";
import { mockApiCall } from "../../utils";
import PaginationSkeleton from "../skeleton/PaginationSkeleton";
import ErrorMessage from "../widgets/ErrorMessage";

type NewsPaginationProps = {
    items: News[],
    itemsPerPage?: number,
}

export default function NewsPagination({ items = [], itemsPerPage = 2 }: NewsPaginationProps) {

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
      <div className="news-carousel px-4 py-2" aria-label="Noticias">
      {visibleItems.length > 0 ? (
        <ul className="news-carousel__list">
          {visibleItems.map((news, index) => (
            <li
              className="news-carousel__item"
              key={`${news.url}-${startIndex + index}`}
            >
              <NewsCard news={news} index={index}/>
            </li>
          ))}
        </ul>
      ) : (
        <p className="news-carousel__empty">No hay noticias disponibles.</p>
      )}
      {pageCount > 1 && (
        <Pagination className="d-flex justify-content-center align-items-center gap-2">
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
