import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./ChapterNavigation.css";

export default function ChapterNavigation({ previous, next, onStep, chapterState, replace = false }) {
  return (
    <nav className="model-chapter-nav" aria-label="Chapter navigation">
      <Link state={chapterState} replace={replace} to={previous ? "#" + previous : "#"} onClick={event => onStep?.(event, -1)}>
        <ArrowLeft /> {previous ? "Previous" : "All chapters"}
      </Link>
      <Link state={chapterState} replace={replace} to={next ? "#" + next : "#"} onClick={event => onStep?.(event, 1)}>
        {next ? "Next chapter" : "All chapters"} <ArrowRight />
      </Link>
    </nav>
  );
}
