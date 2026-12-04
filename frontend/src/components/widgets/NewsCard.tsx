import type { News } from "../../types/news";
import { formatTwoDigits } from "../../utils";

type NewsCardProps = {
  news: News;
  index?: number;
};


export function NewsCard({ news, index = 0 }: NewsCardProps) {
  return (
    <article className="news-card hoverable">
      <a className="news-card__link overlay" href={news.url}></a>
      <h3 className="news-card__index">{formatTwoDigits(index + 1)}</h3>
      <div className="news-card__content">
        <h2 className="news-card__title">{news.title}</h2>
        <p className="news-card__description">{news.description}</p>
      </div>
    </article>
  );
}