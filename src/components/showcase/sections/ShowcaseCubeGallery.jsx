import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { CHAT_URL } from "../../../lib/siteLinks";
import "./ShowcasePage.css";

// Each plan owns one face. Invert its rotations to bring it upright.
const faces = [[0, 0], [90, 0], [90, 90], [180, 0], [270, 0], [270, -90]];
const number = value => String(value).padStart(2, "0");

export default function ShowcaseCubeGallery({ plans }) {
  const track = useRef(null);
  const panel = useRef(null);
  const preview = useRef(null);
  const [index, setIndex] = useState(0);
  const { version, image, placeholder } = plans[index];
  const [y, x] = faces[index];
  const model = "Flanora-" + version;
  const last = plans.length - 1;

  useEffect(() => {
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
  }, [last]);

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
          <span>Scroll or select a plan below</span>
          <a href={CHAT_URL}>Try Flanora <ArrowUpRight /></a>
        </header>
        <div className="showcase-stage">
          <div className="showcase-copy">
            <p>{placeholder ? "Placeholder" : "Gallery sample"} {number(index + 1)} / {number(plans.length)}</p>
            <h2 aria-live="polite">Flanora<em>-{version}</em></h2>
            <Link to={"/showcase/flanora-" + version}>View {model} gallery <ArrowUpRight /></Link>
          </div>
          <button className="showcase-view" aria-label={"Enlarge " + model + " floor plan " + (index + 1)}
            onClick={() => preview.current.showModal()}>
            <span className="showcase-cube" style={{ transform: "translateZ(calc(-0.5 * var(--side))) rotateX(" + -x + "deg) rotateY(" + -y + "deg)" }}>
              {plans.map((plan, i) => (
                <img key={plan.version + plan.image} src={plan.image} alt=""
                  style={{ transform: "rotateY(" + faces[i][0] + "deg) rotateX(" + faces[i][1] + "deg) translateZ(calc(0.5 * var(--side)))" }} />
              ))}
            </span>
            <Maximize2 />
          </button>
        </div>
        <div className="showcase-controls">
          <button disabled={!index} onClick={() => select(index - 1)} aria-label="Previous plan"><ArrowLeft /></button>
          <div>
            {plans.map((plan, i) => (
              <button key={plan.version + plan.image} aria-label={"Show plan " + (i + 1) + ", Flanora-" + plan.version}
                aria-pressed={index === i} onClick={() => select(i)}>{number(i + 1)}</button>
            ))}
          </div>
          <button disabled={index === last} onClick={() => select(index + 1)} aria-label="Next plan"><ArrowRight /></button>
        </div>
      </div>
      <dialog ref={preview} className="showcase-preview" aria-label="Floor plan preview">
        <button aria-label="Close preview" onClick={() => preview.current.close()}><X /></button>
        <img src={image} alt={(placeholder ? "Placeholder" : model) + " floor plan " + (index + 1)} />
      </dialog>
    </section>
  );
}
