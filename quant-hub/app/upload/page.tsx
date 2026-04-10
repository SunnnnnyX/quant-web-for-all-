export default function UploadPage() {
  return (
    <main className="container">
      <section className="page-header">
        <h1>上传分享</h1>
        <p>当前是前端展示版。真正上传功能后续可接 Supabase Storage 或 UploadThing。</p>
      </section>

      <section className="upload-card">
        <h2>上传入口</h2>
        <p className="muted">
          支持上传面经、笔记、岗位信息、项目经验、题解。现在这个版本先展示交互样式，方便你先上线。
        </p>

        <div className="upload-box">
          <h3>拖拽文件到这里，或点击上传</h3>
          <p className="muted">支持 PDF / Markdown / 图片 / 文本文档</p>
          <button className="button-dark">选择文件</button>
        </div>
      </section>
    </main>
  );
}
