import type { News } from "../../types/news";
import { formatTwoDigits } from "../../utils";

type NewsCardProps = {
  news: News;
  index?: number;
};

function formatDate(date: string): string {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }
  return parsedDate.toLocaleString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
export default function ArticlePreview({ news, index = 1 }: NewsCardProps) {
  return (
    <article className="news-card hoverable">
      <a className="news-card__link overlay" href={news.url}></a>
      <h3 className="fw-bold">{formatTwoDigits(index)}</h3>
      <div className="news-card__content">
        <h2 className="news-card__title">{news.title}</h2>
        <p className="news-card__description">{news.description}</p>
      </div>
    </article>
  );
}