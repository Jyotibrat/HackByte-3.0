import { useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { CHAT_URL } from "../../../lib/siteLinks";
import "./ShowcasePage.css";

const number = value => String(value).padStart(2, "0");

// Browser Back restores a history entry. The gallery Back link passes its face explicitly.
const savedFaces = new Map();

function BlueprintTeaser({ active }) {
  return (
    <span className="showcase-teaser" data-active={active}>
      <svg viewBox="0 0 360 360" fill="none" stroke="currentColor" aria-hidden="true">
        <g strokeWidth=".65" opacity=".55">
          <path d="M24 46H336M24 314H336M46 24V336M314 24V336M148 24V108M228 252V336" strokeDasharray="5 4" />
          <path d="M40 29H320M42 33l8-8m94 8 8-8m158 8 8-8M40 331H320M42 335l8-8m174 8 8-8m82 8 8-8" />
        </g>
        <g className="blueprint-walls" strokeWidth="2.5" strokeLinecap="square">
          <path pathLength="1" d="M46 156V46H82M116 46H246M282 46H314V128H268M244 128H218V46M148 46V118H120M94 118H46" />
          <path pathLength="1" d="M314 202V314H282M248 314H124M86 314H46V238H108M134 238H148V314M228 314V244H254M280 244H314" />
        </g>
        <g className="blueprint-details" strokeWidth="1">
          <path d="M82 44h34v4H82zM246 44h36v4h-36zM86 312h38v4H86zM248 312h34v4h-34z" />
          <path d="M94 118V92a26 26 0 0 1 26 26M268 128v-24a24 24 0 0 0-24 24M108 238v26a26 26 0 0 0 26-26M280 244v26a26 26 0 0 1-26 26" />
          <path d="M56 108V56h80v14H70v38zM304 234v-32M238 56v16h58V56zM56 250h40v52H56zM56 289h40M62 294h12m4 0h12" />
          <path d="M159 261h58v42h-58zM159 268h58m-58 7h58m-58 7h58m-58 7h58m-58 7h58M188 300v-36m-4 5 4-5 4 5" />
        </g>
      </svg>
      <span>The next chapter<br /><em>takes shape.</em></span>
    </span>
  );
}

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
          <button className="showcase-view" disabled={!image} aria-label={comingSoon ? "Flanora-v3 coming soon. The next chapter takes shape." : image ? "Enlarge " + model + " floor plan" : "No samples available yet"}
            onClick={() => preview.current.showModal()}>
            <span className="showcase-cube" style={{ transform: "translateZ(calc(-0.5 * var(--side))) rotateY(" + -90 * index + "deg)" }}>
              {plans.map((plan, i) => (
                <span key={plan.version} className="showcase-face" aria-hidden="true"
                  style={{ transform: "rotateY(" + i * 90 + "deg) translateZ(calc(0.5 * var(--side)))" }}>
                  {plan.comingSoon ? <BlueprintTeaser active={i === index} /> :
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
