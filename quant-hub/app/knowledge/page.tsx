export default function KnowledgePage() {
  const groups = [
    {
      title: "数学基础",
      items: ["线性代数", "多元微积分", "优化方法", "随机过程"],
    },
    {
      title: "统计与建模",
      items: ["概率论", "数理统计", "时间序列", "回归与因子"],
    },
    {
      title: "编程与工程",
      items: ["Python", "C++", "SQL", "数据处理与回测"],
    },
    {
      title: "金融知识",
      items: ["资产定价", "衍生品", "风险管理", "市场微观结构"],
    },
  ];

  return (
    <main className="container">
      <section className="page-header">
        <h1>Quant 知识储备</h1>
        <p>不要碎片化收藏，直接按能力模块组织。</p>
      </section>

      <section className="section-grid-2">
        {groups.map((group) => (
          <div className="section-card" key={group.title}>
            <h2>{group.title}</h2>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item} className="tag tag-bordered">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
