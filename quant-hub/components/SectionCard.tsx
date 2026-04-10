type SectionCardProps = {
  title: string;
  desc: string;
  items: string[];
};

export function SectionCard({ title, desc, items }: SectionCardProps) {
  return (
    <section className="section-card">
      <h2>{title}</h2>
      <p>{desc}</p>
      <div className="tags">
        {items.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
