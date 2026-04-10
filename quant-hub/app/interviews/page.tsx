import { ArticleCard } from "@/components/ArticleCard";

const items = [
  {
    title: "量化研究岗常见问题",
    subtitle: "统计 / 因子 / 回测",
    summary: "重点围绕因子有效性、数据偏差、过拟合、IC / IR、稳健性检验。",
    tags: ["因子", "统计", "回测"],
  },
  {
    title: "量化开发岗常见问题",
    subtitle: "C++ / 系统 / 网络",
    summary: "重点围绕内存管理、线程同步、网络通信、系统设计与性能。",
    tags: ["C++", "并发", "系统"],
  },
  {
    title: "交易岗常见问题",
    subtitle: "执行 / 风控 / 盘中判断",
    summary: "更看重交易理解、执行逻辑和风险控制能力。",
    tags: ["交易", "执行", "风控"],
  },
];

export default function InterviewsPage() {
  return (
    <main className="container">
      <section className="page-header">
        <h1>面试经验</h1>
        <p>先做结构化内容库，后面再加真实用户上传和审核流。</p>
      </section>

      <section className="article-grid">
        {items.map((item) => (
          <ArticleCard key={item.title} {...item} />
        ))}
      </section>
    </main>
  );
}
