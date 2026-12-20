import "../styles/research.css";

// Components
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import Header from "../components/research/Header";
import HighlightedSection from "../components/research/HighlightedSection";
import Figure from "../components/research/Figure";
import Table from "../components/research/Table";
import selection from "../assets/research/publications/survey paper 2025/selection.png";
import types from "../assets/research/publications/survey paper 2025/types.png";
import years from "../assets/research/publications/survey paper 2025/years.png";

const paper = "/research/publications/survey-paper-2025.pdf";
const bibtex = `@inproceedings{jain2025floorplanning,
  title = {A State-of-Art Survey on Generative {AI} Techniques for Floor Planning},
  author = {Jain, Ankur and Jyotibrat, Bindupautra and Gogoi, Arunim and Talukdar, Rana and Kushwaha, Avinash and Gill, Navjot Singh},
  booktitle = {GenAICHI: CHI 2025 Workshop on Generative AI and HCI},
  year = {2025},
  pages = {1--23},
  url = {https://generativeaiandhci.github.io/papers/2025/genaichi2025_6.pdf}
}`;

import "./AboutPage.css";

export default function SurveyPaper2025() {
  return (
    <div className="about-page-wrapper">
      <Navbar variant="marketing" />

      <div
        className={[
          "prose prose-lg",
          "prose-a:text-blue-600 prose-a:hover:text-blue-900",
          "prose-a:underline prose-a:decoration-dashed prose-a:underline-offset-4 prose-a:hover:decoration-solid prose-a:font-normal",
          "prose-code:bg-zinc-200",
          "prose-code:text-zinc-800",
          "prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-medium",
          "prose-code:before:content-none prose-code:after:content-none",
          "max-w-none pt-16 pb-6 font-sans",
        ].join(" ")}
      >
        <main className="rp-main pb-12 [&_h1]:text-white [&_h1]:text-3xl sm:[&_h1]:text-5xl">

          {/* ── HEADER ──────────────────────────────────────────────────── */}
          <Header
            title="A State-of-Art Survey on Generative AI Techniques for Floor Planning"
            conference={
              <a
                href="https://generativeaiandhci.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="not-prose text-blue-200 hover:text-blue-100 underline decoration-dashed underline-offset-4 hover:decoration-solid"
              >
                GenAICHI 2025
              </a>
            }
            authors={[
              {
                name: "Ankur Jain",
                url: "https://scholar.google.com/citations?user=pjUGa34AAAAJ&hl=en",
                institution: "VIT Bhopal University",

              },
              {
                name: "Bindupautra Jyotibrat",
                url: "https://becore.space",
                institution: "VIT Bhopal University",

              },
              {
                name: "Arunim Gogoi",
                institution: "VIT Bhopal University",

              },
              {
                name: "Rana Talukdar",
                url: "https://devwithrana.vercel.app/",
                institution: "VIT Bhopal University"
              },
              {
                name: "Avinash Kushwaha",
                url: "https://www.avinashk47.me/",
                institution: "VIT Bhopal University"
              },
              {
                name: "Navjot Singh Gill",
                institution: "VIT Bhopal University"
              },
            ]}
            links={[
              { name: "Paper", url: paper, icon: "ri:file-pdf-2-line" },
              { name: "Code",  url: "https://github.com/Jyotibrat/A-State-of-Art-Survey-on-Generative-AI-Techniques-for-Floor-Planning", icon: "ri:github-line" },
              { name: "ResearchGate", url: "https://www.researchgate.net/publication/404805940_A_State-of-Art_Survey_on_Generative_AI_Techniques_for_Floor_Planning", icon: "academicons:researchgate" },
            ]}
            background={<div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-zinc-950" />}
          />

          <HighlightedSection>
            <h2>Abstract</h2>
            <p>In the recent years the integration of Generative Artificial Intelligence (GenAI) has reshaped the concept of the architectural design, particularly in floor planning domain. This study provides an in-depth review of GenAI techniques, highlighting their applications, evolution, and challenges. The paper highlights advanced generative models that can auto-design and enable one to have real-time customization to satisfy user-specific requirements, including GANs, Vision Transformers, and diffusion models. The paper identifies critical research gaps, such as the lack of multi-objective optimization, dataset limitations, and the need for greater adaptability to cultural and contextual constraints. By analyzing contributions from 2020 to 2024, this review offers valuable insights in order to help practitioners, researchers, and industries apply GenAI for advanced floor planning and eventually open up sustainable, inclusive, and effective architectural solutions. This paper draws together an overall table capturing the variety of technologies and strategies employed in the considered studies. Such technologies encompass cutting-edge tools and frameworks like diffusion models, BERT, dual attention mechanism, among others, as well as the architectures used in deep learning. This paper further critiques the datasets upon which all these studies have been conducted to train their respective models. These datasets, among the most popular ones like ECOBEE dataset, the Place Pulse 2.0 dataset, the Cityscapes dataset, and the HuMob Task 1 and 2 datasets, have been of utmost importance in supporting behavioral and environmental research.</p>
          </HighlightedSection>

          <h2>How the authors selected studies</h2>
          <p>
            The authors searched Google Scholar, IEEE Xplore, ScienceDirect, arXiv
            and other sources for work published from 2020 through 2024. Their
            search covered both floor plan generation and related work in urban
            planning and architectural design.
          </p>
          <p>
            Of 306 records screened, 245 reached full-text review. The authors
            retained 210 studies for in-depth analysis and included 60 in the
            quantitative synthesis.
          </p>
          <Figure
            figure={<img loading="lazy" src={selection} alt="Study selection flowchart showing 61 exclusions at screening and 35 after full-text review." />}
            caption="Figure 1. How the authors identified and screened studies."
          />

          <h2>What the survey found</h2>
          <p>
            The survey brings together studies that tackle different parts of
            the design process. A model that generates a convincing image may
            still leave a designer with a practical question. Can someone move
            between rooms as intended?
          </p>
          <Table>
            <caption>Selected studies from the survey, grouped by design task</caption>
            <thead>
              <tr><th scope="col">Task</th><th scope="col">Approach</th><th scope="col">Study</th></tr>
            </thead>
            <tbody>
              <tr><td>Arrange a building layout around circulation paths</td><td>Path-based generation</td><td>Yong and Chibiao (2022) [60]</td></tr>
              <tr><td>Explore design alternatives with a human collaborator</td><td>Generative adversarial networks</td><td>Hughes et al. (2021) [19]</td></tr>
              <tr><td>Guide image generation with spatial constraints</td><td>Conditional diffusion</td><td>Zhang et al. (2023) [62]</td></tr>
              <tr><td>Extract building energy data</td><td>Generative pre-trained transformers</td><td>Zhang et al. (2024) [61]</td></tr>
            </tbody>
          </Table>

          <h2>Publication trends</h2>
          <p>
            Figure 3 shows a sharp increase in the final year of the review.
            The authors counted 33 publications in 2024, more than the previous
            four years combined. These counts describe the survey sample.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <Figure
              figure={<img loading="lazy" src={types} alt="24 articles, 14 conference papers, 13 journal papers and 11 reviews." />}
              caption="Figure 2. Publication categories reported by the authors."
            />
            <Figure
              figure={<img loading="lazy" src={years} alt="2020 to 2024, respectively, 1, 4, 9, 14 and 33 studies." />}
              caption="Figure 3. Studies by publication year."
            />
          </div>
          <p className="text-sm">
            Figures 2 and 3 total 62 and 61 studies respectively. Figure 1 reports
            60 for the quantitative synthesis. The original figures are reproduced
            here with their published counts.
          </p>

          <h2>Open research questions</h2>
          <ul>
            <li>How can models preserve room relationships and structural constraints when the site or climate changes?</li>
            <li>How can designers combine sketches, images and instructions in different languages?</li>
            <li>How can teams generate and revise layouts with less computing power?</li>
            <li>How can collaborators protect sensitive building data while sharing designs?</li>
          </ul>
          <p>
            The authors call for broader datasets and ways to evaluate several
            goals together. For example, a residential layout may need to balance
            usable space, energy efficiency and a household’s expectations of privacy.
          </p>

          <h2>Cite this paper</h2>
          <p>
            Ankur Jain, Bindupautra Jyotibrat, Arunim Gogoi, Rana Talukdar,
            Avinash Kushwaha, and Navjot Singh Gill. 2025. <em>A State-of-Art
            Survey on Generative AI Techniques for Floor Planning.</em> GenAICHI,
            CHI 2025 Workshop on Generative AI and HCI.
          </p>
          <details>
            <summary className="cursor-pointer font-semibold">BibTeX</summary>
            <pre className="whitespace-pre-wrap break-words"><code>{bibtex}</code></pre>
          </details>
          <p>
            <a href={paper + "#page=20"}>Full bibliography (pages 20–23)</a>
            {" · "}
            <a href={paper} download>Download paper (PDF)</a>
          </p>
        </main>
      </div>
      <Footer />
    </div>
  );
}
