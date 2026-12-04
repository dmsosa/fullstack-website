import { formatDate } from "../../utils";

export default function CurrentTime() {
    const now = new Date();
    return (
        <time
        dateTime={now.toISOString()}
        className="current-time">{formatDate(now)}</time>
    )
}

