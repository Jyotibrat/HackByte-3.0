import ModelChapterHeader from "../components/models/ModelChapterHeader";
import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import gsap from "gsap";
import useLenis from "../components/landing/useLenis";
import { CHAT_URL, DOCS_URL } from "@/lib/siteLinks";
import brief from "../assets/models/flanora-v1/screen copy 4.png";
import structure from "../assets/models/flanora-v1/screen copy 2.png";
import inference from "../assets/models/flanora-v1/screen copy.png";
import drawing from "../assets/models/flanora-v1/screen.png";
import research from "../assets/models/flanora-v1/screen copy 3.png";
import "./FlanoraV1Page.css";

const loadViewer = () => import("../components/models/FlanoraV1/PlanViewer");
const PlanViewer = lazy(loadViewer);

// Use the existing app startup screen to warm up direct evaluation visits.
if (window.location.pathname === "/models/flanora-v1" && window.location.hash === "#evaluation") {
  loadViewer().catch(error => console.warn("Could not preload the floor plan", error));
}

function EvaluationPlan({ parked, sliding, pendingSlide }) {
  const [ready, setReady] = useState(false);
  const [reveal, setReveal] = useState(!parked);
  useLayoutEffect(() => {
    if (parked) setReveal(false);
    if (ready) pendingSlide.current?.play();
  }, [parked, ready, pendingSlide]);
  return (
    <div className="v1-plan" aria-busy={!ready} data-reveal={reveal}>
      <Suspense fallback={<div className="v1-plan-space" aria-hidden="true" />}>
        <PlanViewer onReady={setReady} active={!parked} sliding={sliding} />
      </Suspense>
      <div className="v1-plan-loading v1-label" role="status" aria-hidden={ready}>
        <svg viewBox="0 0 64 52" aria-hidden="true">
          <path d="M2 50V2H62V50H2 M24 2V23H2 M24 32V50 M41 2V31H62 M41 40V50 M24 23H33" />
        </svg>
        Loading floor plan
      </div>
    </div>
  );
}

// Editorial draft. Keep chapter fragments stable when changing the text or artwork.
const chapters = [
  {
    id: "introduction", title: "Before the First Line", image: brief,
    alt: "Architectural notes and a sketch on a roll of tracing paper",
    paragraphs: [
      "A family wants to cook together, keep an eye on the garden and give a night-shift worker somewhere quiet to sleep. Long before anyone draws a wall, the brief already describes a set of relationships.",
      "Flanora-v1 began with a question. How much of that intent can a model carry from ordinary language into a drawing? Our first model explores that question through residential floor plans.",
    ],
  },
  {
    id: "architecture", title: "Inside the Model", image: structure,
    alt: "A plan and an exploded architectural drawing side by side",
    paragraphs: [
      "A floor plan has its own visual language. A gap can be a doorway. Two parallel lines can divide a room from a corridor. Small marks change how an entire home reads.",
      "Flanora-v1 pairs Stable Diffusion v1.5 with ControlNet. Stable Diffusion forms an image through successive denoising steps. ControlNet adds a way to guide spatial structure during those steps.",
    ],
  },
  {
    id: "inference", title: "A Brief Takes Shape", image: inference,
    alt: "Construction lines resolving into a floor plan",
    paragraphs: [
      "Consider a brief for a two-bedroom home with a kitchen beside the dining area and a quiet study. The text describes what belongs together, but leaves the shape of the home open.",
      "During inference, the model refines a noisy representation into a floor plan image. One interpretation might group the bedrooms around a short hall. Another might use the living room to separate them.",
    ],
  },
  {
    id: "evaluation", title: "Reading the Plan", image: drawing,
    alt: "Furnished apartment floor plan",
    paragraphs: [
      "Start at the entrance and trace a route to the kitchen. Does it cross a bedroom? Can someone reach the study without walking through the busiest part of the home?",
      "These questions test the drawing against the original brief. A legible image can still hide an awkward route or an impossible clearance. Dimensions, structure and code compliance need professional review.",
    ],
  },
  {
    id: "learn-more", title: "Beyond the Drawing", image: research,
    alt: "Room relationships sketched as a diagram",
    paragraphs: [
      "A first plan makes the next conversation more specific. Moving a study away from the kitchen may buy quiet at the cost of daylight. Comparing alternatives brings those trade-offs into view.",
      "Explore the v1 gallery and the research behind floor plan generation. For setup and usage guides, visit the documentation.",
    ],
  },
];

const evaluationIndex = chapters.findIndex(chapter => chapter.id === "evaluation");

function ChapterNavigation({ index, onStep }) {
  const next = chapters[index + 1];
  return (
    <nav className="v1-row v1-chapter-nav" aria-label="Chapter navigation">
      <Link to={index ? "#" + chapters[index - 1].id : "#"} onClick={event => onStep(event, index - 1)}>
        <ArrowLeft /> {index ? "Previous" : "All chapters"}
      </Link>
      <Link to={next ? "#" + next.id : "#"} onClick={event => onStep(event, index + 1)}>
        {next ? "Next chapter" : "All chapters"} <ArrowRight />
      </Link>
    </nav>
  );
}

function Chapter({ index, exiting, parked, warmViewer, sliding, pendingSlide }) {
  const chapter = chapters[index];
  const next = chapters[index + 1];
  const heading = "v1-" + chapter.id;
  return (
    <section className="v1-spread" aria-labelledby={heading} inert={exiting || parked} data-parked={parked}>
      {chapter.id === "evaluation" ? (
        warmViewer ? (
          <EvaluationPlan parked={parked} sliding={sliding} pendingSlide={pendingSlide} />
        ) : <div className="v1-plan"><div className="v1-plan-space" /></div>
      ) : <img src={chapter.image} alt={chapter.alt} />}
      <div className="v1-copy">
        <div className="v1-row">
          <span className="v1-label">Flanora-v1 / Chapter 0{index + 1}</span>
          <Link to="#" aria-label="Close chapter" className="v1-circle"><X /></Link>
        </div>
        <h1 id={heading} tabIndex={-1}>{chapter.title}</h1>
        {chapter.paragraphs.map(text => <p key={text}>{text}</p>)}
        {!next && <div className="v1-links">
          <Link to="/showcase/flanora-v1">Showcase <ArrowUpRight /></Link>
          <Link to="/research">Research <ArrowUpRight /></Link>
          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">Documentation <ArrowUpRight /></a>
          <a href={CHAT_URL}>Try Flanora <ArrowUpRight /></a>
        </div>}
      </div>
    </section>
  );
}

export default function FlanoraV1Page() {
  const { hash } = useLocation();
  const index = chapters.findIndex(chapter => "#" + chapter.id === hash);
  const chapter = chapters[index];
  const root = useRef(null);
  const previous = useRef(null);
  const pendingSlide = useRef(null);
  const [step, setStep] = useState(null);
  const slide = step?.to === index ? step : null;
  // Mount the canvas after arrival, never during the slide into a neighboring chapter.
  const warmViewer = index === evaluationIndex || slide?.from === evaluationIndex ||
    (!slide && Math.abs(index - evaluationIndex) === 1);
  useLenis();

  function onStep(event, to) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!chapters[to] || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (slide) {
      event.preventDefault();
      return;
    }
    setStep({ from: index, to, scrollY: window.scrollY });
  }

  useLayoutEffect(() => {
    const oldTitle = document.title;
    document.title = chapter ? chapter.title + " | Flanora-v1" : "Flanora-v1 | Flanora AI";
    const page = root.current;
    if (chapter || previous.current) {
      const target = chapter ? page.querySelector(".v1-spread:not([inert]) h1") : page.querySelector('[href$="#' + previous.current.id + '"]');
      target?.focus({ preventScroll: true });
      if (chapter) window.scrollTo({ top: 0, behavior: "instant" });
      else target?.scrollIntoView({ block: "nearest" });
    }
    previous.current = chapter;
    if (page.querySelector('.v1-spread[inert][data-parked="false"]')) {
      return () => { document.title = oldTitle; };
    }
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(chapter ? ".v1-spread:not([inert]) > :not(.v1-plan)" : ".v1-cover", {
        opacity: 0, y: 32, duration: 0.65, stagger: 0.075, ease: "power3.out",
      });
    }, root);
    return () => { motion.revert(); document.title = oldTitle; };
  }, [chapter]);

  useLayoutEffect(() => {
    if (!slide) return;
    const stage = root.current.querySelector(".v1-stage");
    const outgoing = stage.querySelector('.v1-spread[inert][data-parked="false"]');
    const incoming = stage.querySelector(".v1-spread:not([inert])");
    const direction = Math.sign(slide.to - slide.from);
    const transition = gsap.timeline({
      defaults: { duration: 0.82, ease: "power3.inOut" },
      onComplete: () => setStep(null),
    });
    // Preserve the visible part of a tall chapter when the next one starts at the top.
    transition.set(outgoing, { y: -slide.scrollY })
      .to(outgoing, { xPercent: -100 * direction }, 0)
      .fromTo(incoming, { xPercent: 100 * direction }, { xPercent: 0 }, 0);
    // A fast second click can beat the first WebGL frame. Hold at the start
    // briefly, then let the loading indicator travel with the page if needed.
    let timeout;
    if (incoming.querySelector('.v1-plan[aria-busy="true"]')) {
      transition.pause(0);
      pendingSlide.current = transition;
      timeout = window.setTimeout(() => transition.play(), 350);
    }
    return () => {
      clearTimeout(timeout);
      pendingSlide.current = null;
      transition.revert();
    };
  }, [slide]);

  return (
    <article ref={root} className="v1-page flanora-models-page">
      {chapter ? (
        <div className="v1-reader">
          <div className="v1-stage">
            {/* Shared grid cell keeps chapter height and the canvas DOM position stable. */}
            {chapters.map((item, i) => (
              <Chapter key={item.id} index={i} exiting={i === slide?.from}
                parked={i !== index && i !== slide?.from} warmViewer={warmViewer}
                sliding={Boolean(slide)} pendingSlide={pendingSlide} />
            ))}
          </div>
          <ChapterNavigation index={index} onStep={onStep} />
        </div>
      ) : <>
        <ModelChapterHeader version="v1">
          Our first text-to-image model for residential floor plans.
        </ModelChapterHeader>
        <nav className="v1-covers" aria-label="Model chapters">
          {chapters.map(({ id, title, image }, i) => (
            <Link className="v1-cover" key={id} to={"#" + id}>
              <img src={image} alt="" />
              <span className="v1-label">0{i + 1}</span>
              <span className="v1-title">{title}</span>
              <span className="v1-circle"><Plus /></span>
            </Link>
          ))}
        </nav>
        <div className="v1-row v1-end">
          <Link to="/models"><ArrowLeft /> All models</Link>
          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">Documentation <ArrowUpRight /></a>
        </div>
      </>}
    </article>
  );
}
