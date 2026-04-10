import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";
import { ArticleCard } from "@/components/ArticleCard";

const sections = [
  {
    title: "Quant 求职路线",
    desc: "按岗位拆分实习、校招和全职路径，把岗位地图、简历、项目包装和时间线放在一起。",
    items: ["岗位地图", "实习时间线", "简历模板", "项目包装"],
  },
  {
    title: "Quant 知识储备",
    desc: "把数学、统计、机器学习、金融工程、编程等内容系统整理，不再碎片化。",
    items: ["概率统计", "随机过程", "时间序列", "Python / C++"],
  },
  {
    title: "Quant 面试经验",
    desc: "按公司、岗位、轮次和知识点组织面经，不做流水账。",
    items: ["笔试", "研究岗", "开发岗", "高频题"],
  },
];

const interviews = [
  {
    title: "量化研究岗一面",
    subtitle: "买方研究团队",
    summary: "核心会问 IC / IR、协方差平稳、过拟合、特征构造和策略评价。",
    tags: ["因子", "时间序列", "统计"],
  },
  {
    title: "量化开发二面",
    subtitle: "高频 / 低延迟方向",
    summary: "更看重工程实现，常问内存、并发、网络、系统设计。",
    tags: ["C++", "并发", "系统"],
  },
  {
    title: "笔试真题整理",
    subtitle: "自营量化交易",
    summary: "偏 Python 和统计实战，要求快速写清洗、回测和风险指标。",
    tags: ["Python", "回测", "风险管理"],
  },
];

export default function HomePage() {
  return (
    <main className="container">
      <section className="hero">
        <div className="hero-card">
          <div className="hero-badge">极简风 Quant 网站 · 可直接部署版</div>
          <h1>把 Quant 求职、学习和面经整合成一个网站</h1>
          <p>
            这不是简单堆内容，而是把求职路线、知识储备、面试经验和用户上传整理成可浏览、可筛选、可积累的平台。
          </p>

          <div className="button-row">
            <Link href="/jobs" className="button-dark">
              看求职路线
            </Link>
            <Link href="/interviews" className="button-outline">
              看面经样例
            </Link>
          </div>

          <div className="stats">
            <div className="stat">
              <strong>12+</strong>
              <span className="muted">岗位方向</span>
            </div>
            <div className="stat">
              <strong>80+</strong>
              <span className="muted">知识主题</span>
            </div>
            <div className="stat">
              <strong>300+</strong>
              <span className="muted">面经条目</span>
            </div>
            <div className="stat">
              <strong>持续新增</strong>
              <span className="muted">用户上传</span>
            </div>
          </div>
        </div>

        <aside className="search-card">
          <h2>站内搜索雏形</h2>
          <p className="muted">按公司、岗位、轮次、知识点和编程语言筛选。</p>
          <div className="search-input">
            搜索，例如：Jane Street / 因子面试 / 随机过程 / C++
          </div>
          <div className="tags">
            {["研究岗", "开发岗", "概率", "时间序列", "高频", "Python"].map((tag) => (
              <span className="tag tag-bordered" key={tag}>
                #{tag}
              </span>
            ))}
          </div>
          <div className="list">
            <div className="list-item">高频量化研究岗常问的 IC / IR 区别</div>
            <div className="list-item">随机过程面试常见题整理</div>
            <div className="list-item">用户上传：某私募量化开发二面复盘</div>
          </div>
        </aside>
      </section>

      <section className="section-grid-3">
        {sections.map((section) => (
          <SectionCard key={section.title} {...section} />
        ))}
      </section>

      <section className="section-grid-2">
        <div className="section-card">
          <h2>知识储备地图</h2>
          <p>
            用知识树替代碎片化收藏，把“该学什么”和“面试怎么考”放到同一套结构里。
          </p>
          <div className="tags">
            {[
              "概率论与数理统计",
              "线性代数与优化",
              "随机过程",
              "时间序列",
              "机器学习",
              "期权与衍生品",
              "因子研究",
              "Python / C++ / SQL",
            ].map((item) => (
              <span key={item} className="tag tag-bordered">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="dark-card">
          <h2>这个网站最该做的不是炫技</h2>
          <p>
            真正重要的是：内容结构清楚、搜索顺手、上传门槛低、筛选准确。极简风格正适合这个目标。
          </p>
          <div className="list">
            {["先做展示站和分类", "再接数据库与标签搜索", "最后补用户系统和后台审核"].map(
              (step, index) => (
                <div className="step" key={step}>
                  <span className="step-index">{index + 1}</span>
                  <span>{step}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section>
        <div className="page-header">
          <h1>精选面试经验</h1>
          <p>不是流水账，而是可提炼、可复用、可筛选的经验库。</p>
        </div>

        <div className="article-grid">
          {interviews.map((item) => (
            <ArticleCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </main>
  );
}
