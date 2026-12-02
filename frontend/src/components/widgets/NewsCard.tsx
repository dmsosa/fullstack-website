import type { News } from "../../types/news";

type NewsCardProps = {
  news: News;
};

function formatDate(date: string): string {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}
export function NewsCard({ news }: NewsCardProps) {
  return (
    <article className="news-card">
      <a className="news-card__link" href={news.url}>
        <img className="news-card__image" src={news.img} alt={news.title} />
        <div className="news-card__content">
          <time className="news-card__date" dateTime={news.date}>
            {formatDate(news.date)}
          </time>
          <h2 className="news-card__title">{news.title}</h2>
          <p className="news-card__description">{news.description}</p>
        </div>
      </a>
    </article>
  );
}