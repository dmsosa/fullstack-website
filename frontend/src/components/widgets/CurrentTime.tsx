import { formatDate } from "../../utils";

export default function CurrentTime() {
    const now = new Date();
    return (
        <span
        className="current-time">{formatDate(now)}</span>
    )
}

