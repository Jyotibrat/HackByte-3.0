import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import entries from "../data/changelog.json";
import { v1Images, v2Images } from "../lib/showcaseImages";
import drawing from "../assets/models/flanora-v1/screen.png";
import "./ChangelogPage.css";

const illustrations = { gallery: [v1Images[0], v2Images[3] ?? v2Images[0], v1Images[1]].filter(Boolean).map(image => image.url), plan: [drawing] };
const categories = ["All", ...new Set(entries.map(entry => entry.category))];
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export default function ChangelogPage() {
  const [category, setCategory] = useState("All");
  const updates = entries.filter(entry => category === "All" || entry.category === category);

  useEffect(() => {
    const previous = document.title;
    document.title = "Flanora AI | Changelog";
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="flanora-models-page changelog">
      <div className="changelog-inner">
        <header>
          <h1>Changelog</h1>
          <p>What’s new in Flanora’s tools, models and research.</p>
        </header>
        <div className="change-toolbar">
          <div role="group" aria-label="Filter updates">
            {categories.map(item => (
              <button key={item} aria-pressed={item === category}
                onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="sr-only">{updates.length} {category} updates</div>
        {updates.map(entry => (
          <article key={entry.id} id={entry.id}>
            <time dateTime={entry.date}>{dateFormat.format(new Date(entry.date))}</time>
            <div className="change-entry">
              <div>
                <span>{entry.category}</span>
                <h2>{entry.title}</h2>
                <p>{entry.summary}</p>
                {entry.link && <Link to={entry.link}>{entry.action} <ArrowUpRight size={17} /></Link>}
              </div>
              {entry.art && (
                <div className="change-art" aria-hidden="true">
                  {illustrations[entry.art].map((src, index) => <img key={index} src={src} alt="" loading="lazy" />)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
