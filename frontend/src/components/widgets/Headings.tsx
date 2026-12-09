import type { THeadingTag } from "../../types/common"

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
    const HeadingTag = `h${size}` as THeadingTag
    return (
        <div className="headings-wrapper">
            {top && 
            <div className="top-heading">
                {top}
            </div>
            }
            <HeadingTag className={`${clazz} h${size} headings-lines-wrapper`}>
                {lines.map((line) => {
                    return (
                    <div key={line} className="line">
                        <span>{line}</span>
                    </div>
                    )
                })}
            </HeadingTag>
        </div>
    )
}