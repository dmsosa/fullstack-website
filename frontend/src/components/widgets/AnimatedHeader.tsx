const sizes: { [key: number]: string } = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
    5: "h5",
    6: "h6",
}

export default function AnimatedHeader({
    top,
    lines,
    size
}:
{
    top?: string,
    lines: string[],
    size: number
}
) {
    const mapped_size = sizes[size]
    return (
        <div className="animated-heading-wrapper">
            {top && 
            <div className="top-heading">
                {top}
            </div>
            }
            <div className={`${mapped_size} heading-lines-wrapper`}>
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