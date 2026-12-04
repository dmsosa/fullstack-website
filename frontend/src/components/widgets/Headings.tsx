const sizes: { [key: number]: string } = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
    5: "h5",
    6: "h6",
}

export default function Headings({
    top,
    lines,
    size,
    clazz = ""
}:
{
    top?: string,
    lines: string[],
    size: number,
    clazz?: string
}
) {
    const mapped_size = sizes[size]
    return (
        <div className="headings-wrapper">
            {top && 
            <div className="top-heading">
                {top}
            </div>
            }
            <div className={`${clazz} ${mapped_size} headings-lines-wrapper`}>
                {lines.map((line) => {
                    return (
                    <div key={line} className="line">
                        <span>{line}</span>
                    </div>
                    )
                })}
            </div>
        </div>
    )
}