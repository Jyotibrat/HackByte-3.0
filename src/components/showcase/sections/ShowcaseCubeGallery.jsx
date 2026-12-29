import { useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { CHAT_URL } from "../../../lib/siteLinks";
import "./ShowcasePage.css";

const number = value => String(value).padStart(2, "0");

// Browser Back restores a history entry. The gallery Back link passes its face explicitly.
const savedFaces = new Map();

export default function ShowcaseCubeGallery({ plans }) {
  const track = useRef(null);
  const panel = useRef(null);
  const preview = useRef(null);
  const { key, state } = useLocation();
  const [initialFace] = useState(() => {
    const face = savedFaces.get(key) ?? state?.face;
    return Number.isInteger(face) && plans[face] ? face : 0;
  });
  const [index, setIndex] = useState(initialFace);
  const { version, image, placeholder, comingSoon } = plans[index];
  const model = "Flanora-" + version;
  const last = plans.length - 1;

  // Wait until PageTransition has mounted the actual track, before its first paint.
  useLayoutEffect(() => {
    const distance = track.current.offsetHeight - panel.current.offsetHeight;
    // The opening scale animation temporarily offsets getBoundingClientRect().
    const top = initialFace ? track.current.offsetTop + Math.max(0, distance) * initialFace / last : 0;
    window.scrollTo({ top, behavior: "instant" });
    const sync = () => {
      const distance = track.current.offsetHeight - panel.current.offsetHeight;
      if (distance <= 0 || preview.current.open) return;
      const progress = -track.current.getBoundingClientRect().top / distance;
      setIndex(Math.max(0, Math.min(last, Math.round(progress * last))));
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [last, initialFace]);

  function select(next) {
    const distance = track.current.offsetHeight - panel.current.offsetHeight;
    if (distance > 0) {
      const start = window.scrollY + track.current.getBoundingClientRect().top;
      window.scrollTo({ top: start + distance * next / last, behavior: "instant" });
    }
    setIndex(next);
  }

  return (
    <section ref={track} className="showcase-track flanora-models-page" aria-label="Floor plan showcase">
      <div ref={panel} className="showcase-panel">
        <header>
          <h1>Showcase</h1>
          <span>Scroll or select a model below</span>
          <a href={CHAT_URL}>Try Flanora <ArrowUpRight /></a>
        </header>
        <div className="showcase-stage">
          <div className="showcase-copy">
            <p>{placeholder ? "Placeholder" : "Model"} {number(index + 1)} / {number(plans.length)}</p>
            <h2 aria-live="polite">Flanora<em>-{version}</em></h2>
            {comingSoon ? <span className="showcase-status">Coming soon</span> : (
              <Link to={"/showcase/flanora-" + version} state={{ face: index }}
                onClick={() => savedFaces.set(key, index)}>View {model} gallery <ArrowUpRight /></Link>
            )}
          </div>
          <button className="showcase-view" disabled={!image} aria-label={comingSoon ? "Flanora-v3 coming soon" : image ? "Enlarge " + model + " floor plan" : "No samples available yet"}
            onClick={() => preview.current.showModal()}>
            <span className="showcase-cube" style={{ transform: "translateZ(calc(-0.5 * var(--side))) rotateY(" + -90 * index + "deg)" }}>
              {plans.map((plan, i) => (
                <span key={plan.version} className="showcase-face" aria-hidden="true"
                  style={{ transform: "rotateY(" + i * 90 + "deg) translateZ(calc(0.5 * var(--side)))" }}>
                  {plan.comingSoon ? <span className="showcase-teaser">v3</span> :
                    plan.image ? <img src={plan.image} alt="" /> : "No samples available yet."}
                </span>
              ))}
            </span>
            {image && <Maximize2 />}
          </button>
        </div>
        <div className="showcase-controls">
          <button disabled={!index} onClick={() => select(index - 1)} aria-label="Previous model"><ArrowLeft /></button>
          <div>
            {plans.map((plan, i) => (
              <button key={i} aria-label={"Show model " + (i + 1) + ", Flanora-" + plan.version}
                aria-pressed={index === i} onClick={() => select(i)}>{number(i + 1)}</button>
            ))}
          </div>
          <button disabled={index === last} onClick={() => select(index + 1)} aria-label="Next model"><ArrowRight /></button>
        </div>
      </div>
      <dialog ref={preview} className="showcase-preview" aria-label="Floor plan preview">
        <button aria-label="Close preview" onClick={() => preview.current.close()}><X /></button>
        {image && <img src={image} alt={(placeholder ? "Placeholder" : model) + " floor plan"} />}
      </dialog>
    </section>
  );
}
