import { useEffect } from "react";
import ShowcaseCubeGallery from "../components/showcase/sections/ShowcaseCubeGallery";
import { featured, previewImages, v1Images } from "../lib/showcaseImages";
import apartment from "../assets/showcase/flanora-v2/1bhk-12.png";

const plans = [
  { version: "v1", image: featured(v1Images, "test_0000.png", 0) },
  { version: "v2", image: apartment },
  { version: "v2.1", image: featured(previewImages, "test_0002.png", 0), placeholder: true },
  { version: "v3", comingSoon: true },
];

export default function ResultsPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Flanora AI | Showcase";
    return () => { document.title = previous; };
  }, []);

  return <ShowcaseCubeGallery plans={plans} />;
}
