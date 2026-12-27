import { useEffect } from "react";
import ShowcaseCubeGallery from "../components/showcase/sections/ShowcaseCubeGallery";
import v1First from "../assets/showcase/flanora-v1/test_0000.png";
import v1Second from "../assets/showcase/flanora-v1/test_0001.png";
import v1Third from "../assets/showcase/flanora-v1/test_0002.png";
import v2First from "../assets/showcase/flanora-v2/test_0003.png";
import v2Second from "../assets/showcase/flanora-v2/test_0004.png";
import v2Third from "../assets/showcase/flanora-v2/test_0005.png";

const plans = [
  { version: "v1", image: v1First },
  { version: "v2", image: v2First },
  { version: "v2.1", image: v1Third, placeholder: true },
  { version: "v1", image: v1Second },
  { version: "v2", image: v2Second },
  { version: "v2.1", image: v2Third, placeholder: true },
];

export default function ResultsPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Flanora AI | Showcase";
    return () => { document.title = previous; };
  }, []);

  return <ShowcaseCubeGallery plans={plans} />;
}
