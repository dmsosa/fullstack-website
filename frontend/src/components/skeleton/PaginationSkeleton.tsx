
export function PageCardSkeleton() {

  return <div className="shadow-sm card bg-body px-5 py-2 position-relative mb-3 placeholder-wave bg-primary rounded-lg">
    <div className="d-flex justify-content-center align-items-center gap-3">
        <div className="rounded-circle p-5 placeholder bg-body-emphasis"></div>
        <div className="w-100 px-3">
            <p>
                <span className="placeholder col-1 d-block bg-body-emphasis rounded-pill placeholder-sm"></span>
                <span className="placeholder col-2 bg-body-emphasis rounded-pill placeholder-xs"></span>
            </p>
        </div>
    </div>
        <div className="w-100 px-3 py-3">
            <p>
                <span className="placeholder col-8 d-block bg-body-emphasis rounded-pill placeholder-sm"></span>
                <span className="placeholder col-10 bg-body-emphasis rounded-pill placeholder-xs"></span>
                <span className="placeholder col-10 d-block bg-body-emphasis rounded-pill placeholder-sm"></span>
                <span className="placeholder col-6 bg-body-emphasis rounded-pill placeholder-xs"></span>
            </p>
        </div>
    </div>
}


export default function PaginationSkeleton() {

  return <div className="">
    <div></div>
    {
        Array.from({length: 6}).map((_, i) => (
            <PageCardSkeleton key={i}></PageCardSkeleton>
        ))
    }
    <div></div>
  </div>

}


