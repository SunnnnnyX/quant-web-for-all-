import { SectionCard } from "@/components/SectionCard";

const cards = [
  {
    title: "量化研究岗",
    desc: "重数学、统计、因子建模、时间序列、回测和策略评价。",
    items: ["因子研究", "风控", "策略评价", "论文复现"],
  },
  {
    title: "量化开发岗",
    desc: "重工程实现、系统性能、C++、并发、数据库和低延迟理解。",
    items: ["C++", "系统设计", "网络", "性能优化"],
  },
  {
    title: "量化交易岗",
    desc: "更偏执行、盘感、交易逻辑与策略落地，部分岗位也会重编程。",
    items: ["执行逻辑", "交易微观结构", "风控", "策略跟踪"],
  },
];

export default function JobsPage() {
  return (
    <main className="container">
      <section className="page-header">
        <h1>Quant 求职路线</h1>
        <p>把岗位差异讲清楚，比泛泛而谈“学 Quant”有用得多。</p>
      </section>

      <section className="section-grid-3">
        {cards.map((card) => (
          <SectionCard key={card.title} {...card} />
        ))}
      </section>

      <section className="timeline-card">
        <h2>推荐节奏</h2>
        <div className="list">
          <div className="list-item">大一到大二：补数学、概率统计、Python，先做基础项目。</div>
          <div className="list-item">大二到大三：按方向补时间序列、机器学习、C++、金融工程。</div>
          <div className="list-item">大三到大四：集中做实习、项目包装、简历优化和模拟面试。</div>
        </div>
      </section>
    </main>
  );
}
