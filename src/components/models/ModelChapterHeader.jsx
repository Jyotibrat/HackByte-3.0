import "./ModelChapterHeader.css";

export default function ModelChapterHeader({ version, children }) {
  return (
    <header className="model-chapter-header">
      <h1>Flanora<span>-{version}</span></h1>
      <p>{children}</p>
    </header>
  );
}
