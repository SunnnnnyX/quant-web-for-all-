type ArticleCardProps = {
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
};

export function ArticleCard({ title, subtitle, summary, tags }: ArticleCardProps) {
  return (
    <article className="article-card">
      <div className="muted">{subtitle}</div>
      <h3>{title}</h3>
      <p>{summary}</p>
      <div className="tags">
        {tags.map((tag) => (
          <span key={tag} className="tag tag-bordered">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
