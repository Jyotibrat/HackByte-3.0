import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import privacyPolicyMarkup from "../content/privacy-policy.html?raw";
import termsOfUseMarkup from "../content/terms-of-use.html?raw";

import "./ResearchPage.css";

import "./PoliciesPage.css";

const policies = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    summary: "How we collect, use and protect your personal information.",
    markup: privacyPolicyMarkup,
  },
  {
    slug: "terms-of-use",
    title: "Terms of Use",
    summary: "The terms that apply when you use Flanora AI services.",
    markup: termsOfUseMarkup,
  },
  {
    slug: "community-license",
    title: "Community License",
    summary: "Planned licensing terms for using and sharing Flanora models and code.",
    pending: true,
  },
];

export default function PoliciesPage() {
  const { policy } = useParams();
  const current = policies.find(item => item.slug === policy);
  useEffect(() => {
    const previous = document.title;
    document.title = "Flanora AI | " + (current?.title ?? "Policies");
    return () => { document.title = previous; };
  }, [current]);

  if (current?.markup) {
    return (
      <div className="flanora-research-page blueprint-bg min-h-screen flex flex-col pb-[150px]">
        <section className="flanora-policy-page">
          <article className="flanora-policy-content" dangerouslySetInnerHTML={{ __html: current.markup }} />
        </section>
      </div>
    );
  }

  return (
    <div className="flanora-research-page blueprint-bg">
      <section className="policy-directory">
        {current?.pending ? (
          <>
            <Link className="policy-back" to="/policies"><ArrowLeft size={18} /> All policies</Link>
            <h1>{current.title}</h1>
            <p className="license-note">Coming soon. The Flanora Community License has not been published yet.</p>
          </>
        ) : (
          <>
            <header>
              <h1>Policies</h1>
              <p>Explore how we handle your data and the terms for using Flanora AI.</p>
            </header>
            <ol>
              {policies.map(({ slug, title, summary, pending }, index) => (
                <li key={slug}>
                  <Link to={"/policies/" + slug}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <h2>{title}</h2>
                    <div>
                      {pending && <strong>Coming soon</strong>}
                      <p>{summary}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
        <div className="policy-help">
          Questions about {current ? "licensing" : "our policies"}?
          <Link to="/contact">Contact us <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </div>
  );
}
