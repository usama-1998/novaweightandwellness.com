import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BlogLayout } from "@/components/blog/BlogLayout";

import heroImg from "@/assets/blog/peptides-bpc-157-hero-woman-phone-kitchen-grand-rapids.webp";
import coffeeImg from "@/assets/blog/peptides-friends-coffee-shop-traverse-city-phone.webp";
import vialsImg from "@/assets/blog/peptides-unlabeled-glass-vials-laboratory-bench.webp";
import chainImg from "@/assets/blog/peptides-short-amino-acid-chain-illustration.webp";
import labImg from "@/assets/blog/peptides-research-laboratory-scientist-microscope.webp";
import hikeImg from "@/assets/blog/peptides-woman-hiking-northern-wisconsin-knee-discomfort.webp";
import shoulderImg from "@/assets/blog/peptides-woman-shoulder-pain-michigan-farmhouse-kitchen.webp";
import npImg from "@/assets/blog/peptides-nurse-practitioner-reading-journal-article-wisconsin-office.webp";
import cleanroomImg from "@/assets/blog/peptides-pharmacist-sterile-cleanroom-compounding-hood.webp";
import parcelImg from "@/assets/blog/peptides-unmarked-package-snowy-michigan-porch.webp";
import licenseImg from "@/assets/blog/peptides-woman-verifying-license-laptop-madison-evening.webp";
import superiorImg from "@/assets/blog/peptides-lake-superior-sunrise-marquette-michigan.webp";
import telehealthWiImg from "@/assets/blog/peptides-telehealth-visit-wisconsin-farmhouse-kitchen.webp";
import telehealthMiImg from "@/assets/blog/peptides-telehealth-visit-michigan-lake-cottage.webp";
import strengthImg from "@/assets/blog/peptides-strength-training-wisconsin-basement-gym.webp";
import ptImg from "@/assets/blog/peptides-physical-therapist-single-leg-squat-clinic.webp";
import influencerImg from "@/assets/blog/peptides-skeptical-woman-fitness-influencer-video.webp";
import notebookImg from "@/assets/blog/peptides-notebook-pill-organizer-kitchen-table-morning.webp";
import runnerImg from "@/assets/blog/peptides-woman-jogging-milwaukee-lakefront-dawn.webp";
import bloodImg from "@/assets/blog/peptides-blood-draw-baseline-labs-outpatient-lab.webp";
import nightImg from "@/assets/blog/peptides-woman-awake-at-night-phone-glow-michigan.webp";
import walkingImg from "@/assets/blog/peptides-women-walking-group-michigan-state-park-autumn.webp";
import pharmacistImg from "@/assets/blog/peptides-pharmacist-counter-conversation-wisconsin-pharmacy.webp";
import beachImg from "@/assets/blog/peptides-woman-lake-michigan-beach-golden-retriever-evening.webp";

const SLUG = "peptides-bpc-157-safety-women-michigan-wisconsin";
const PAGE_URL = `https://novaweightandwellness.com/blog/${SLUG}`;
const PAGE_TITLE =
  "Are Peptides Like BPC-157 Safe? An Honest Guide for Women in Michigan and Wisconsin";

export const Route = createFileRoute("/blog/peptides-bpc-157-safety-women-michigan-wisconsin")({
  head: () => ({
    links: [{ rel: "canonical", href: PAGE_URL }],
    meta: [
      { title: "Are Peptides Like BPC-157 Safe? MI & WI Women's Guide | Novaleo" },
      {
        name: "description",
        content:
          "Is BPC-157 safe? An evidence-based guide for women in Michigan and Wisconsin: what the research shows, FDA and state rules, real risks, and safer options.",
      },
      { property: "og:title", content: PAGE_TITLE },
      {
        property: "og:description",
        content:
          "An honest, fully referenced guide for Michigan and Wisconsin women on BPC-157 and other wellness peptides: the animal and human evidence, the 2026 FDA and HHS decisions, how to verify a pharmacy and prescriber, and what works instead.",
      },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "article" },
      { property: "og:image", content: "https://novaweightandwellness.com/og-image-v6.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      {
        name: "twitter:description",
        content:
          "BPC-157 and wellness peptides, graded claim by claim, written for women in Michigan and Wisconsin.",
      },
      { name: "twitter:image", content: "https://novaweightandwellness.com/og-image-v6.jpg" },
    ],
  }),
  component: BlogComponent,
});

/* ---------- Small presentational helpers (identical markup to the other pillar posts) ---------- */

const P = ({ children }: { children: ReactNode }) => (
  <p className="text-lg leading-relaxed text-foreground/85 mb-5">{children}</p>
);

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-3xl md:text-4xl font-display text-primary mt-16 mb-6">{children}</h2>
);

const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="text-xl md:text-2xl font-display text-primary mt-10 mb-4">{children}</h3>
);

const UL = ({ children }: { children: ReactNode }) => (
  <ul className="list-disc pl-6 space-y-2 mb-6 text-lg leading-relaxed text-foreground/85">
    {children}
  </ul>
);

const OL = ({ children }: { children: ReactNode }) => (
  <ol className="list-decimal pl-6 space-y-2 mb-6 text-lg leading-relaxed text-foreground/85">
    {children}
  </ol>
);

const Quote = ({ children }: { children: ReactNode }) => (
  <p className="text-lg leading-relaxed text-foreground/85 mb-5 italic border-l-4 border-secondary/40 pl-6 my-8">
    {children}
  </p>
);

const Callout = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="bg-muted/60 border border-border rounded-xl p-6 my-8">
    <p className="font-display text-xl text-primary mb-3">{title}</p>
    <div className="text-base leading-relaxed text-foreground/80 space-y-3">{children}</div>
  </div>
);

const Fig = ({ src, alt, caption }: { src: string; alt: string; caption?: string }) => (
  <figure className="my-8">
    <img
      src={src}
      alt={alt}
      className="rounded-2xl shadow-lg w-full"
      width={800}
      height={450}
      loading="lazy"
    />
    {caption && (
      <figcaption className="mt-3 text-sm text-foreground/60 text-center">{caption}</figcaption>
    )}
  </figure>
);

const PL = ({ slug, children }: { slug: string; children: ReactNode }) => (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  <Link to={`/blog/${slug}` as any} className="text-secondary font-semibold hover:underline">
    {children}
  </Link>
);

const SL = ({ to, children }: { to: string; children: ReactNode }) => (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  <Link to={to as any} className="text-secondary font-semibold hover:underline">
    {children}
  </Link>
);

const X = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-secondary font-semibold hover:underline"
  >
    {children}
  </a>
);

/** Numbered citation that jumps to the matching entry in the References list. */
const C = ({ n }: { n: number | number[] }) => {
  const list = Array.isArray(n) ? n : [n];
  return (
    <sup className="ml-0.5 text-xs">
      {list.map((num, i) => (
        <span key={num}>
          {i > 0 && ","}
          <a href={`#ref-${num}`} className="text-secondary hover:underline">
            [{num}]
          </a>
        </span>
      ))}
    </sup>
  );
};

const Cta = ({ heading, body }: { heading: string; body: string }) => (
  <div className="bg-secondary/10 border border-secondary/30 rounded-2xl p-8 my-12">
    <p className="font-display text-xl text-primary mb-3">{heading}</p>
    <p className="text-foreground/70 mb-5">{body}</p>
    <Link to="/book-free-assessment-call" className="btn-gold">
      Book Free Assessment Call
    </Link>
  </div>
);

const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="overflow-x-auto my-8 rounded-2xl border border-border">
    <table className="w-full text-left border-collapse text-base">
      <thead>
        <tr className="bg-primary/5">
          {head.map((h, i) => (
            <th key={i} className="p-4 font-display text-primary border-b border-border">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="text-foreground/80">
        {rows.map((row, ri) => (
          <tr key={ri} className="border-b border-border last:border-b-0">
            {row.map((cell, ci) => (
              <td key={ci} className={`p-4 align-top ${ci === 0 ? "font-semibold" : ""}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const tocItems = [
  { id: "the-question-in-the-group-chat", label: "The Question in the Group Chat" },
  { id: "the-short-answer", label: "The Short Answer, Before the Long One" },
  { id: "what-is-a-peptide", label: "First, What Is a Peptide?" },
  { id: "what-bpc-157-is", label: "What BPC-157 Is, and Where It Came From" },
  { id: "why-midlife-women-are-targeted", label: "Why Midlife Women Are Being Marketed To" },
  { id: "what-the-animal-research-shows", label: "What the Animal Research Actually Shows" },
  { id: "what-the-human-evidence-contains", label: "What the Human Evidence Actually Contains" },
  {
    id: "the-safety-picture",
    label: "The Safety Picture: What We Know, What We Do Not, and What We Worry About",
  },
  {
    id: "how-drug-development-normally-works",
    label: "How Drug Development Normally Works, and Where BPC-157 Sits",
  },
  { id: "how-to-read-a-peptide-study", label: "How to Read a Peptide Study in Ten Minutes" },
  {
    id: "how-bpc-157-is-regulated-in-2026",
    label: "How BPC-157 Is Regulated in the United States Right Now",
  },
  {
    id: "research-use-only-and-the-gray-market",
    label: '"Research Use Only" Vials and the Gray Market',
  },
  {
    id: "how-compounding-works",
    label: "How Compounding Works, and What a Legitimate Compounded Product Looks Like",
  },
  { id: "oral-and-topical-forms", label: "What About Oral and Topical BPC-157?" },
  { id: "what-applies-in-michigan", label: "What Applies to You in Michigan" },
  { id: "what-applies-in-wisconsin", label: "What Applies to You in Wisconsin" },
  {
    id: "telehealth-med-spas-and-ads",
    label: "Telehealth Platforms, Clinics, and Med Spas: Who Is Actually Prescribing?",
  },
  {
    id: "how-to-verify-a-prescriber-and-a-pharmacy",
    label: "How to Verify a Prescriber, a Pharmacy, and a Product",
  },
  {
    id: "michigan-and-wisconsin-quick-reference",
    label: "Your Michigan and Wisconsin Quick Reference",
  },
  {
    id: "the-other-peptides-women-are-offered",
    label: "The Other Peptides Women Are Being Offered",
  },
  {
    id: "joint-and-tendon-pain-what-works",
    label: "Joint and Tendon Pain: What Actually Has Trial Evidence",
  },
  {
    id: "gut-healing-claims",
    label: "Gut Healing Claims, Ulcerative Colitis, and Where the Peptide Started",
  },
  {
    id: "sleep-mood-skin-libido-energy-and-weight-claims",
    label: "Sleep, Mood, Skin, Libido, Energy, and Weight: Sorting the Claims",
  },
  {
    id: "peptides-hormone-therapy-and-approved-options",
    label: "Peptides, Hormone Therapy, and the Approved Options for Midlife Symptoms",
  },
  {
    id: "athletes-and-active-women",
    label: "If You Compete: Athletes, Masters Competitors, and Active Women",
  },
  { id: "who-should-be-especially-cautious", label: "Who Should Be Especially Cautious" },
  {
    id: "decoding-the-marketing",
    label: "Decoding the Marketing: Claims, What They Usually Mean, and What to Ask",
  },
  {
    id: "if-you-already-use-a-peptide",
    label: "If You Are Already Using a Peptide: Harm Reduction Without Judgment",
  },
  {
    id: "what-a-responsible-clinician-does",
    label: "What a Responsible Clinician Does, and What We Do at Novaleo",
  },
  { id: "four-illustrative-scenarios", label: "Four Illustrative Scenarios" },
  { id: "cost-and-value", label: "Cost, Value, and the Cash-Pay Reality" },
  {
    id: "a-30-day-plan-before-you-spend-a-dollar",
    label: "A 30-Day Plan Before You Spend a Dollar",
  },
  { id: "myths-on-both-sides", label: "Myths on Both Sides" },
  {
    id: "what-research-cannot-tell-us",
    label: "What the Research Cannot Tell Us, and What Would Change My Mind",
  },
  {
    id: "answering-your-friend-in-the-group-chat",
    label: "How to Answer Your Friend in the Group Chat",
  },
  { id: "comprehensive-faq", label: "Comprehensive FAQ" },
  { id: "glossary", label: "Glossary" },
  { id: "closing-katies-note", label: "A Personal Note from Katie" },
  { id: "references", label: "References" },
];

function BlogComponent() {
  return (
    <BlogLayout
      title={PAGE_TITLE}
      author="Kathryn Long, NP-C"
      date="2026-12-10"
      readTime="121 min read"
      heroImg={heroImg}
      heroAlt="Woman in her late 40s at a wooden kitchen table in a Grand Rapids, Michigan brick bungalow on a cold autumn morning, scrolling on her phone with a thoughtful, skeptical expression, a cup of tea and a closed notebook beside her"
      tocItems={tocItems}
      slug={SLUG}
      breadcrumbTitle="Are Peptides Like BPC-157 Safe?"
      eyebrow="Peptides and Wellness Trends"
      faqSchema={faqSchema}
      relatedPosts={[
        {
          slug: "functional-medicine-legit-evidence-women-michigan-wisconsin",
          title:
            "Is Functional Medicine Legit? An Honest, Evidence-Based Answer for Women in Michigan and Wisconsin",
        },
        {
          slug: "ozempic-not-working-michigan-wisconsin-women",
          title:
            "Why Am I Not Losing Weight on Ozempic? A Functional Medicine Perspective for Michigan and Wisconsin Women",
        },
        {
          slug: "bioidentical-hormone-therapy-guide-michigan-wisconsin",
          title:
            "The Complete Guide to Bioidentical Hormone Therapy: Risks, Benefits, and What Actually Happens",
        },
      ]}
    >
      {/* Disclaimer */}
      <div className="bg-muted/60 border border-border rounded-xl p-5 mb-10 text-sm text-foreground/70 leading-relaxed">
        <strong className="text-foreground/90">Informational purposes only.</strong> This article is
        written for educational purposes and does not constitute medical advice. It describes the
        state of the evidence and the rules that apply to women in Michigan and Wisconsin as of
        December 10, 2026, and it cannot replace an examination by a licensed clinician who knows
        your history. Peptide products, dosing, and regulations are changing quickly, so confirm
        current details with your clinician, your pharmacist, and the official sources linked below.
        Chest pain, trouble breathing, swelling of the face or throat, a spreading red or hot
        injection site, fever, or severe headache after any injection needs emergency care, not a
        wellness consultation. The short scenarios in this guide are illustrative composites and are
        not real individuals, and the photographs are AI-generated illustrations that do not depict
        real patients. This content was written by Kathryn Long, NP-C and is intended for review by
        a licensed clinician before any clinical application, with particular attention to the
        regulatory summaries, the evidence summaries, and the sections that describe our own
        practice.
      </div>

      {/* Section 1 */}
      <section id="the-question-in-the-group-chat">
        <H2>The Question in the Group Chat</H2>
        <P>
          It is a Tuesday evening in early December, and a woman in Traverse City is standing at her
          kitchen counter with her phone in one hand and a pot of soup on the stove. She is
          fifty-one. She runs the front office for a busy dental practice, she walks her dog every
          morning along the water until the snow makes it impractical, and for the past eight months
          a right shoulder that used to be fine has been telling her otherwise every time she
          reaches for a high shelf or fastens her seatbelt. A friend from her walking group has just
          posted in the group chat. It is a photo of a small glass vial and a caption that says her
          own shoulder has never felt better, that she is sleeping like a teenager, and that
          "everyone in our age group needs to know about BPC."
        </P>
        <P>
          Within ten minutes the woman in Traverse City is deep in a feed she did not know existed.
          There is a podcast clip about "the healing peptide." There is a reel from a fitness coach
          in a sleeveless top explaining that her tendons are "basically glued back together." There
          is a comment thread in which a woman in Green Bay says it fixed her knee, another in Grand
          Rapids says it fixed her gut, and a third in Madison says it did nothing at all but she
          will keep taking it anyway. Somewhere in the scroll there is a link to a clinic that
          offers a "free peptide consultation," and another to a website that sells small vials
          labeled "for research use only," complete with a calculator for working out how much
          sterile water to add.
        </P>
        <P>
          She does not buy anything that night. She does something that many women now do, and that
          I think is the wisest first move available to them. She types a question into a search
          bar. The question is short and a little afraid: is this safe?
        </P>
        <P>
          This guide exists to answer that question honestly, for women who live in Michigan and
          Wisconsin, and to do it with the care that a question about injecting an experimental drug
          deserves. I am a nurse practitioner, board certified, with more than two decades in
          clinical practice, and I have a particular allergy to two kinds of writing about this
          topic. The first is the breathless kind, the kind that treats a compound studied mostly in
          rats as a settled miracle and treats anyone who asks for evidence as an obstacle. The
          second is the dismissive kind, the kind that waves a hand, says "unproven," and leaves a
          woman with a sore shoulder and a sleepless winter exactly where she started, only now with
          the added message that her curiosity was foolish. Neither of those serves you. What serves
          you is the actual state of the evidence, the actual state of the law, and a clear map of
          what to do with both.
        </P>
        <Fig
          src={coffeeImg}
          alt="Two women in their 50s at a small table in a Traverse City, Michigan coffee shop, one showing the other something on her phone while both look curious and slightly doubtful, with a snowy main street visible through the window"
          caption="Most women meet peptides the way they meet most health trends: through a friend, a feed, and a phone."
        />
        <P>
          I will say at the outset what I will not do. I will not tell you where to buy a peptide,
          how much to take, or how to inject it. Nothing in this article is a dosing guide, and I
          will explain why a responsible clinician would decline to write one. I will not scold you
          for being tempted. Midlife women are tempted by these products for reasons that are
          completely understandable, and I will spend a good part of this guide on those reasons,
          because a reader who feels respected will actually finish the argument. And I will not
          pretend that this field is more settled than it is. As I write this, in the second week of
          December 2026, the regulatory picture for BPC-157 and a handful of related peptides has
          changed three times in six months, and the people who tell you the story is simple, in
          either direction, are selling something.
        </P>
        <P>
          Here is the thread I will follow. First, a plain-language explanation of what a peptide
          is, because the word has been stretched until it means almost nothing. Then, what BPC-157
          actually is and where the research came from. Then the animal studies, the human studies,
          and the safety questions, taking each in turn and saying clearly how strong the evidence
          is. Then the part that is specific to you as a woman in Michigan or Wisconsin: what the
          federal government did this autumn, what your state's pharmacy and licensing laws say, who
          is allowed to prescribe and dispense these products to you, and how to check. Then the
          other peptides women are being offered, the symptoms they are marketed for, and what the
          evidence supports for those symptoms instead. Then practical sections for the woman who
          has already decided to use a peptide, the woman who is on the fence, and the woman who
          simply wants to be able to answer her friend in the group chat with confidence.
        </P>
        <P>
          If you read only one section, read the next one. It is the short version of everything
          that follows.
        </P>
      </section>

      {/* Section 2 */}
      <section id="the-short-answer">
        <H2>The Short Answer, Before the Long One</H2>
        <P>
          Is BPC-157 safe? The honest answer is that no one knows, and that "no one knows" is itself
          the most important safety fact about it. A drug is not considered safe because no one has
          been seriously hurt by it so far. It is considered safe when it has been tested in the
          people who will use it, in enough of them, for long enough, with careful monitoring, and
          the results have been reviewed by regulators who have no financial stake in the outcome.
          BPC-157 has not been through that process. A 2026 systematic review that searched Embase,
          PubMed, the Cochrane Library, and ClinicalTrials.gov through June 1, 2026 found exactly
          three published human studies of BPC-157 for any indication, involving 30 people in total,
          and judged all three to be of poor methodological quality, with the overall certainty of
          the evidence rated "very low."
          <C n={1} />
        </P>
        <Callout title="The short version, in eight points">
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>It is not an approved drug.</strong> No FDA-approved BPC-157 product exists
              for any condition, and a 2026 pharmaceutics review states that there is no approved
              formulation, no validated dosing regimen, and no completed phase II clinical trial.
              <C n={2} />
            </li>
            <li>
              <strong>The human evidence is tiny.</strong> Three small, uncontrolled studies, all
              from the same lead author, involving 30 people. All reported improvement and no
              adverse events, and all were judged poor quality.
              <C n={[1, 3]} />
            </li>
            <li>
              <strong>The animal evidence is large but narrow.</strong> Most of it comes from one
              research group at the University of Zagreb. A PubMed search I ran on December 10, 2026
              found that about three out of four BPC-157 papers list one of two Zagreb researchers
              as an author, and none is indexed as a clinical or randomized trial.
              <C n={4} />
            </li>
            <li>
              <strong>Federal rules shifted in 2026, but nothing was approved.</strong> In July an
              FDA advisory committee voted narrowly in favor of adding BPC-157 to a compounding list
              over the objection of FDA's own staff, and on October 30 HHS published a notice saying
              it does not intend to take enforcement action against certain compounders of six
              peptides. That is a statement about enforcement, not a finding that these drugs are
              safe or effective.
              <C n={[5, 6]} />
            </li>
            <li>
              <strong>Your state still matters.</strong> In Michigan, any pharmacy doing business in
              the state, wherever it is located, must be licensed there. In Wisconsin, out-of-state
              pharmacies need a license to ship prescription drugs to you. A "research use only"
              vial from a website is not a prescription product from a licensed pharmacy, and FDA
              has said in writing that such labels do not change what the product is intended for.
              <C n={[7, 8, 9]} />
            </li>
            <li>
              <strong>The biggest practical risk is probably the product, not the molecule.</strong>{" "}
              Identity, purity, sterility, and dose are unverified in gray-market products, and an
              injected product bypasses many of the body's natural defenses. Michigan knows this
              lesson better than any other state: in 2012, contaminated injectable steroids made by
              a compounding pharmacy caused 261 cases of infection and 16 deaths in Michigan alone.
              <C n={10} />
            </li>
            <li>
              <strong>
                The symptoms peptides are sold for usually have better-supported answers.
              </strong>{" "}
              Progressive strength training, tendon loading programs, weight management, sleep
              treatment, and, for some women, menopausal hormone therapy have randomized trial
              evidence behind them. I summarize it later in this guide.
            </li>
            <li>
              <strong>If you use one anyway, tell your clinician.</strong> Not so that you will be
              lectured, but so that your care team can account for it, watch for problems, and
              report them.
            </li>
          </ol>
        </Callout>
        <P>
          That list is a summary of an argument, and I would like you to be able to check the
          argument, not just accept it. Every factual claim in this guide carries a numbered
          reference that opens the original source, and where sources disagree or I could not verify
          something directly, I say so in the text. I would rather you leave this page a little more
          skeptical of everyone, including me, than more confident than the evidence allows.
        </P>
        <P>
          A word about how to read the word "unproven." In medicine it covers a wide range. A
          therapy can be unproven because no one has looked, because the studies were too small to
          tell, because the studies were done in animals and have not yet been repeated in people,
          or because good studies were done and found nothing. BPC-157 sits in the middle of that
          range: promising in animals, essentially untested in people, with a few small human
          reports that are consistent with benefit and also consistent with the placebo effect, the
          natural course of an injury, and ordinary regression to the mean. Where a therapy sits on
          that range tells you how to hold it. You hold a therapy that has failed good trials
          loosely and with suspicion. You hold a therapy that has never been properly tested with
          curiosity and caution, and you do not put it in your body on the strength of a
          testimonial.
        </P>
      </section>

      {/* Section 3 */}
      <section id="what-is-a-peptide">
        <H2>First, What Is a Peptide?</H2>
        <P>
          Before we talk about one particular peptide, it helps to understand why the word itself
          has become slippery. A peptide is a short chain of amino acids, the same building blocks
          that make up proteins. There is no single bright line between a peptide and a protein in
          biology, but regulators draw one for practical purposes. In 2020 FDA finalized a rule
          defining a protein, for the purposes of how biological products are regulated, as an amino
          acid polymer with a specific defined sequence that is greater than 40 amino acids in size,
          and the agency's explanation of that rule notes that the term protein is distinct from and
          excludes peptide, meaning amino acid chains that are generally shorter and simpler.
          <C n={11} /> So a peptide, in everyday regulatory language, is a chain of up to about 40
          amino acids. That is a statement about size. It is not a statement about safety,
          effectiveness, or quality.
        </P>
        <Fig
          src={chainImg}
          alt="Abstract illustration of a short chain of glossy colored beads linked together like a necklace, representing a small peptide molecule, on a soft teal and cream background"
          caption="A peptide is simply a short chain of amino acids. The word describes size, not safety or evidence."
        />
        <P>
          That distinction matters because the marketing of "peptides" depends on a kind of borrowed
          trust. Some of the most important and best-tested drugs in modern medicine are peptides.
          Insulin is a peptide hormone. Semaglutide and tirzepatide, the medicines behind Ozempic,
          Wegovy, Mounjaro, and Zepbound, are peptides that went through years of large randomized
          trials before they were approved.
          <C n={12} /> A 2019 FDA approval, Vyleesi (bremelanotide), is an injectable peptide
          indicated for premenopausal women with a specific, carefully defined form of low sexual
          desire, and its label states plainly that it is not indicated for postmenopausal women or
          for men.
          <C n={13} /> Tesamorelin, sold as Egrifta, is a peptide approved for one narrow purpose,
          reducing excess abdominal fat in adults with HIV who have lipodystrophy, and its label
          specifies that it is not indicated for weight loss management.
          <C n={14} /> Those are real, regulated medicines with real labels that say exactly what
          they have been shown to do and for whom.
        </P>
        <P>
          When a wellness influencer says "peptides" in a tone of voice that borrows from insulin,
          the implication is that the whole category has earned the same trust. It has not. The
          category contains approved drugs with decades of data, experimental compounds that never
          completed a trial, and substances sold in unlabeled vials by websites that ship from
          places you cannot identify. The word covers all of them equally. A useful habit, which I
          will encourage throughout this guide, is to stop asking "is this peptide safe?" and start
          asking three narrower questions. What exactly is this substance? Who has studied it, in
          whom, and how well? And who is responsible for the quality of the specific vial that would
          be put into my body?
        </P>
        <Table
          head={["Category", "What it is", "Who checks it before you get it", "Example"]}
          rows={[
            [
              "FDA-approved peptide drug",
              "A peptide that completed the full approval process for a specific indication",
              "FDA reviews safety, effectiveness, and manufacturing before marketing",
              "Semaglutide, tirzepatide, bremelanotide (Vyleesi), tesamorelin (Egrifta)",
            ],
            [
              "Compounded peptide (503A pharmacy)",
              "A product a licensed pharmacy prepares for an individual patient on a prescription",
              "State licensing boards oversee the pharmacy. FDA does not review the compounded product's safety, effectiveness, or quality before it reaches the patient",
              "A compounded product from a state-licensed pharmacy, where federal and state law permit it",
            ],
            [
              '"Research use only" product',
              "A vial sold by a website with a disclaimer that it is not for human consumption",
              "No one. FDA has stated that such labeling does not change the intended use as a drug for human use",
              'Lyophilized powder sold with a "peptide calculator" and bacteriostatic water',
            ],
            [
              "Cosmetic or oral supplement ingredient",
              "A peptide in a topical skin product or a food-type supplement",
              "Different regulatory categories with different rules. Not the subject of this guide",
              "Topical skin-care serums, powdered collagen peptides",
            ],
          ]}
        />
        <P>
          The table above is the single most useful frame in this entire article, so I will repeat
          its logic in one sentence. The word "peptide" tells you how long a molecule is. The
          category it falls into tells you who, if anyone, has checked it. Almost everything that
          goes wrong in this space goes wrong in the third row.
        </P>
      </section>

      {/* Section 4 */}
      <section id="what-bpc-157-is">
        <H2>What BPC-157 Is, and Where It Came From</H2>
        <P>
          BPC-157 stands for Body Protection Compound 157. It is a chain of fifteen amino acids with
          the sequence GEPPPGKPADDAGLV, which is why you will sometimes see it called a
          pentadecapeptide, from the Greek for fifteen.
          <C n={15} /> A 2026 review describes it as a synthetic peptide derived from a fragment of
          a protein found in gastric juice, and the older literature uses the phrase "stable gastric
          pentadecapeptide," because the fragment was reported to remain intact in stomach acid,
          which is unusual for a peptide.
          <C n={[2, 15]} /> The name matters for one reason: it explains why the earliest research
          focused on ulcers and the gut, and why the claims later expanded outward to tendons,
          muscle, bone, nerves, blood vessels, and nearly every organ system.
        </P>
        <P>
          The research history is worth knowing, because it shapes how much weight the evidence can
          bear. A 2025 systematic review of the musculoskeletal literature identified 544 articles
          on BPC-157 spanning 1993 through mid-2024.
          <C n={16} /> The great majority of that literature traces back to a single research group
          in the Department of Pharmacology at the University of Zagreb School of Medicine in
          Croatia. When I ran a PubMed search on December 10, 2026 for BPC-157 in titles and
          abstracts, it returned 236 records, and 176 of them, about 75 percent, listed P. Sikiric
          or S. Seiwerth, both Zagreb researchers, as an author.
          <C n={4} /> The same search found that publications rose sharply in the past two years,
          from 7 records in 2024 to 16 in 2025 and 39 so far in 2026, which tracks the explosion of
          consumer interest more than any new clinical breakthrough.
        </P>
        <P>
          I want to be careful about what that concentration does and does not mean. It does not
          mean the work is fraudulent or wrong. A productive group working on a compound for three
          decades will naturally account for most of the papers, and some of their work has been
          carried out with collaborators elsewhere. It does mean that the field has fewer
          independent confirmations than its volume of publications suggests, and independent
          replication is the thing that turns an interesting finding into an established one.
          Several research teams outside the original group have published animal work on BPC-157,
          including a pharmacokinetic study in rats and dogs that I will describe shortly, but the
          human literature, as you will see, is thinner still.
          <C n={17} />
        </P>
        <P>
          The proposed mechanisms read like a wish list. Reviews describe BPC-157 as activating
          signaling through the vascular endothelial growth factor receptor 2 pathway, increasing
          nitric oxide production through an Akt and endothelial nitric oxide synthase route,
          engaging ERK1/2 signaling, and increasing growth hormone receptor expression, all of which
          would be expected to promote the formation of new blood vessels and the activity of repair
          cells.
          <C n={[3, 16]} /> New blood vessel formation, called angiogenesis, is exactly what a
          poorly vascularized tissue like a tendon needs to heal, and that logic is the heart of the
          enthusiasm. It is also, as we will discuss in the safety section, the source of one of the
          central theoretical worries, because uncontrolled angiogenesis is a feature of tumor
          growth.
        </P>
        <P>
          Two pharmacology facts deserve emphasis because they cut against the simplest version of
          the story. First, BPC-157 does not stay in the body for long. In rats and dogs, the
          elimination half-life of the intact peptide was less than 30 minutes, and the peptide was
          rapidly broken down into small fragments and single amino acids.
          <C n={17} /> The single human pilot study of intravenous infusion, which enrolled two
          people, is consistent with that short half-life.
          <C n={2} /> A drug that disappears within an hour but is claimed to produce healing
          effects lasting weeks to months is not impossible, since many drugs trigger processes that
          outlast them, but a 2026 review notes that this pharmacokinetic and pharmacodynamic
          disconnect has never been resolved in humans.
          <C n={2} /> Second, the bioavailability of an intramuscular injection, meaning the
          fraction that reaches the bloodstream, was only about 14 to 19 percent in rats and 45 to
          51 percent in dogs, which means the animal-to-human translation of any dose is genuinely
          uncertain.
          <C n={17} />
        </P>
        <P>
          Finally, the clinical development story. The Zagreb group has long described an enema
          formulation of BPC-157, designated PL 14736, as having been tested in a clinical phase II
          study for ulcerative colitis, and a 2012 review from the group says exactly that.
          <C n={15} /> I looked for the published results. A PubMed search for PL 14736 returns that
          single review article and no trial report, and a 2026 pharmaceutics review concludes that
          BPC-157 has no completed phase II clinical trial.
          <C n={2} /> At the July 2026 FDA advisory committee meeting, an FDA reviewer reportedly
          asked a question that sounds almost philosophical, "What is BPC-157?", explaining that
          people disagree about what the substance even is, and another FDA scientist said it is
          "not well-characterized."
          <C n={5} /> I do not offer that to score a point. I offer it because it captures where we
          are. After more than three decades of research, regulators looking at the compound still
          describe it as incompletely characterized, and that is a more important fact than any
          individual rat experiment.
        </P>
        <Callout title="What to carry forward from this section">
          <p>
            BPC-157 is a fifteen amino acid synthetic peptide with a three-decade research history
            concentrated in one group. It breaks down in the body within an hour, has no approved
            formulation, no validated dose, and no completed phase II trial. Everything that follows
            about its effects in humans rests on a very small base.
          </p>
        </Callout>
      </section>

      {/* Section 5 */}
      <section id="why-midlife-women-are-targeted">
        <H2>Why Midlife Women Are Being Marketed To</H2>
        <P>
          If you feel as though peptides are suddenly being pitched at you personally, you are not
          imagining it. The audience for these products is not random, and understanding why will
          help you evaluate the pitch with a clearer head. I want to take this seriously and without
          judgment, because the reasons women are drawn to peptides are, almost without exception,
          reasons I would find persuasive if I were in their position.
        </P>
        <H3>Because the symptoms are real and common</H3>
        <Fig
          src={shoulderImg}
          alt="A woman in her mid 50s reaching for a high shelf in a bright Michigan farmhouse kitchen, wincing slightly and holding her shoulder with her other hand in winter daylight"
          caption="A shoulder that will not reach the top shelf is a real problem, and it deserves a real answer."
        />
        <P>
          Joint and muscle pain is one of the most common complaints of the menopausal transition,
          and one of the most overlooked. A 2010 review in <em>Maturitas</em> concluded that
          arthralgia is experienced by more than half of women around the time of menopause, that
          the prevalence appears to rise through the transition, and that it is thought to relate to
          falling estrogen, with a similar syndrome appearing after sudden withdrawal of hormone
          therapy or during treatment with aromatase inhibitors.
          <C n={18} /> A 2026 report from a community cohort in Beijing followed 327 women through
          the transition and found that about 65 percent met the study's definition of menopausal
          arthralgia, and that it clustered with hot flashes, night sweats, and vaginal discomfort.
          <C n={19} /> That cohort is from China and cannot simply be mapped onto women in Michigan
          or Wisconsin, but its direction agrees with what clinicians see everywhere. A woman in her
          late forties who suddenly cannot raise her arm, or whose hips ache every morning, is not
          being dramatic. Something real is happening, and it deserves a real answer.
        </P>
        <P>
          Add the rest of the picture. Sleep fragments. Weight redistributes. Recovery from a hard
          workout takes days instead of hours. The tendons that carried you through two decades of
          running, gardening, and lifting grandchildren start to complain. If you are in
          perimenopause, your hormones are fluctuating in ways that affect sleep, mood, temperature
          regulation, and pain processing at the same time. I have written at length about these
          overlapping changes in our guides on{" "}
          <PL slug="perimenopause-in-your-30s-michigan-wisconsin">
            perimenopause in the mid-thirties
          </PL>
          , on{" "}
          <PL slug="menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin">
            menopause after fifty
          </PL>
          , and on{" "}
          <PL slug="hormonal-sleep-anxiety-women-michigan-wisconsin">hormonal sleep and anxiety</PL>
          . The point here is simply that a woman at this stage of life has many symptoms, many of
          them poorly addressed, and a marketing message that promises to address several at once is
          going to sound like a gift.
        </P>
        <H3>Because established treatments are underused</H3>
        <P>
          There is a quieter reason, and it is the one that makes me most uncomfortable. For two
          decades, many women were told, often by their own clinicians, that menopausal hormone
          therapy was dangerous and that their symptoms were something to endure. That message was
          driven in large part by the way an early trial was reported, and it has been substantially
          revised. In February 2026, FDA announced approved labeling changes to six menopausal
          hormone therapy products, removing the risk statements for cardiovascular disease, breast
          cancer, and probable dementia from the boxed warning, and the agency's own announcement
          noted that in 2020 about 41 million U.S. women were ages 45 to 64, yet only about 2
          million women ages 46 to 65 received a hormone therapy prescription.
          <C n={20} /> Whatever you think of the politics around that decision, the practical
          consequence is clear. A great many women who might benefit from an approved, studied
          treatment are not receiving it, and into that gap flows an enormous marketing machine
          selling unapproved alternatives. If you want the detailed evidence on hormone therapy, our
          guides to{" "}
          <PL slug="bioidentical-hormone-therapy-guide-michigan-wisconsin">
            bioidentical hormone therapy
          </PL>{" "}
          and to{" "}
          <PL slug="hot-flashes-night-sweats-women-michigan-wisconsin">
            hot flashes and night sweats
          </PL>{" "}
          go through it, and our <SL to="/hormone-therapy">hormone therapy page</SL> explains how an
          evaluation works.
        </P>
        <H3>Because the information environment is unreliable</H3>
        <P>
          The third reason is simply that the information a woman finds when she searches is mixed,
          and sometimes badly so. Researchers at the Hospital for Special Surgery in New York tested
          eleven AI tools in May 2026 with standardized questions about unregulated peptides for
          musculoskeletal recovery. The dedicated tools scored, on average, 21.6 out of 30 on a
          validated quality scale, which the authors rated "good," and the answers were accurate
          more often than they were complete. But the assistants built into social media varied
          widely, and the one embedded in Instagram spread misinformation, claiming that BPC-157
          accelerates recovery and endorsing its use after surgery. Every one of the eleven tools
          produced text at a college reading level, well above the sixth to eighth grade level
          recommended for patient materials.
          <C n={21} />
        </P>
        <P>
          Another 2026 study looked at what patients see when they search Google for questions about
          peptides in orthopedic care. The most common questions were about what the compound is and
          what it does, followed by questions about risks and complications. The websites that
          appeared were a mix of commercial, academic, and government sources, and quality varied
          enormously: government websites averaged 3.6 out of 4 on a standard transparency and
          reliability benchmark, while medical practice websites and single-surgeon websites
          averaged 0.7.
          <C n={22} /> In plain terms, the sources most likely to be selling you a peptide were the
          least likely to meet basic standards for disclosing authorship, sources, and conflicts of
          interest.
        </P>
        <H3>Because use is climbing quickly</H3>
        <P>
          The marketing is working. A 2026 analysis of de-identified clinical notes from a large
          U.S. federated health-system network found that newly documented BPC-157 users rose from
          23 in 2020 to 508 in 2025, a 22-fold increase, with 18-fold growth even after adjusting
          for the size of the population. More than half of the documented users, 56.6 percent, were
          also using other agents such as testosterone, anti-inflammatory drugs, TB-500, or
          corticosteroids, and when the source of BPC-157 was recorded it was most often a
          compounding pharmacy or a gray-market vendor.
          <C n={23} /> That study cannot tell us how many women in Michigan or Wisconsin are using
          these products. But it tells us that the trend is steep, that many people combine peptides
          with other drugs, and that clinicians are increasingly seeing patients who use them.
        </P>
        <Callout title="A note on the feeling behind the search">
          <p>
            If you have been dismissed, if a clinician told you your shoulder is "just aging" or
            your sleep "just stress," the pull of a product that promises to fix it is not a
            character flaw. It is a rational response to being under-served. The solution is not to
            feel foolish. It is to demand an evaluation that takes your symptoms seriously and a
            treatment plan whose evidence you can read.
          </p>
        </Callout>
      </section>

      {/* Section 6 */}
      <section id="what-the-animal-research-shows">
        <H2>What the Animal Research Actually Shows</H2>
        <Fig
          src={labImg}
          alt="A scientist in a white lab coat and safety glasses examining samples at a laboratory bench with a microscope, notebooks and glassware"
          caption="Decades of laboratory work lie behind the enthusiasm for BPC-157, almost all of it in animals and cells."
        />
        <P>
          The enthusiasm for BPC-157 is not invented. It rests on a large body of laboratory work,
          and it would be unfair to describe that work as nothing. A 2025 systematic review of the
          musculoskeletal literature found that, among the 36 studies that met its criteria, 35 were
          preclinical, and that in those animal models BPC-157 was reported to improve functional,
          structural, and biomechanical outcomes in muscle, tendon, ligament, and bone injuries,
          along with reducing inflammatory signaling and promoting pathways involved in cell growth
          and the formation of new blood vessels.
          <C n={16} /> Another 2025 review summarizes a similar picture and describes the compound
          as showing "regenerative properties across numerous animal models."
          <C n={3} /> The Zagreb group's own review articles go further, describing protective
          effects in the gut, blood vessels, heart, nerves, liver, and many other organs, and a
          favorable animal safety profile, reporting that they never reached a dose lethal to even
          one percent of animals, which they abbreviate as "LD1 not achieved."
          <C n={24} /> A fair reader should hold both facts: the signals in animals are consistent
          and numerous, and they come disproportionately from one group.
        </P>
        <H3>What a rat experiment is and is not</H3>
        <P>
          It helps to picture how a typical animal experiment of this kind is designed. A young,
          otherwise healthy animal is given a standardized injury: a cut tendon, a crushed muscle, a
          transected ligament. Some animals receive the peptide, injected near the injury or given
          by another route, on a fixed schedule starting at a set time after the injury. Others
          receive a saline control. The researchers measure healing over days or weeks. This design
          is excellent for answering a narrow question, which is whether the compound changes
          healing in that model. It is much less suited to answering the question that matters to a
          fifty-two-year-old woman with six months of shoulder pain, which is whether the compound
          will help a degenerating, chronically overloaded tendon in a body with changing hormones,
          a lifetime of wear, and a dozen other variables.
        </P>
        <P>
          That is an inference on my part, not a finding from a specific study, and I flag it as
          such. But it is a well-grounded inference, and it points to a general principle that
          applies to every compound with a large animal literature and little human data. Sun and
          colleagues, writing in 2022 about why clinical drug development fails, begin from the
          observation that ninety percent of clinical drug development fails despite many successful
          strategies.
          <C n={25} /> Most of those failed drugs had promising laboratory data. The path from the
          rodent to the person is long and littered with compounds that behaved beautifully in
          animals and did nothing, or something harmful, in people. This is not an argument that
          BPC-157 will fail. It is an argument that you should not take the animal results as a
          forecast for you.
        </P>
        <H3>The questions the animal data cannot answer</H3>
        <UL>
          <li>
            What dose, by what route, on what schedule, for how long, would be effective and safe in
            a woman of a given weight and age? No validated human dose exists, and the 2026
            pharmaceutics review states this directly.
            <C n={2} />
          </li>
          <li>
            Does a peptide with a half-life under 30 minutes produce meaningful effects in human
            tissue, and through what mechanism? The pharmacokinetic and pharmacodynamic relationship
            has not been worked out in people.
            <C n={[17, 2]} />
          </li>
          <li>
            What happens with repeated use over months or years? Preclinical safety studies reported
            no adverse effects across several organ systems, but a 2025 systematic review emphasized
            that no clinical safety data were found.
            <C n={16} />
          </li>
          <li>
            Does the signaling that promotes healing also promote harm in some tissues or in people
            with particular risk factors, such as a history of hormone-sensitive cancer? We do not
            know, and I return to this in the safety section.
          </li>
          <li>
            How do the animal results hold up when someone other than the original investigators
            repeats them, in different labs, with blinded assessment and preregistered protocols?
            Some independent animal work exists, but it is a small share of the literature.
            <C n={4} />
          </li>
        </UL>
        <H3>The proponents' counterargument</H3>
        <P>
          It would be a mistake to present only one side. The Zagreb group has published a 2025
          review arguing directly against the safety speculation, maintaining that BPC-157 has "high
          safety (LD1 not achieved)," that it controls rather than blindly stimulates angiogenesis,
          and that it shows "anti-tumor potential in vivo and in vitro," meaning in animals and in
          cell culture.
          <C n={24} /> Those are the researchers' claims, made by the people with the largest stake
          in the compound's reputation, and they are based on animal and laboratory data. They are
          worth knowing and worth taking seriously as hypotheses. They are not a substitute for a
          human safety trial, and the people best placed to run one have not yet been able to
          complete it.
        </P>
        <P>
          I think the right way to hold all of this is the way a good clinician holds any
          preclinical finding. The laboratory work is a reason for researchers to design careful
          human trials. It is not a reason to skip them. The most important single sentence in the
          2026 pharmaceutics review, to my mind, is the observation that over three decades of
          consistent preclinical activity have produced no approved formulation and no completed
          phase II trial.
          <C n={2} /> That gap, more than any individual experiment, is the story.
        </P>
      </section>

      {/* Section 7 */}
      <section id="what-the-human-evidence-contains">
        <H2>What the Human Evidence Actually Contains</H2>
        <P>
          This is the section that most surprised me when I first went through the literature
          systematically, and it is the one I most want you to read slowly. Given how loudly BPC-157
          is promoted for human use, you might expect a body of clinical trials behind it. There is
          not. A 2026 PRISMA-compliant systematic review, registered in advance with PROSPERO and
          searching Embase, PubMed, the Cochrane Library, and ClinicalTrials.gov through June 1,
          2026, found only three human studies in total. They comprised a retrospective study of
          intra-articular injections for knee pain with 16 patients, a retrospective pilot study of
          an injection into the bladder wall for interstitial cystitis in 12 women, and a
          prospective pilot study of intravenous safety in 2 people. All three reported symptom
          improvement in most participants without treatment-related adverse events, and all three
          were judged to be of poor methodological quality. The authors rated the overall certainty
          of the evidence "very low" and concluded that BPC-157 "should not be used clinically in
          humans outside ethically approved, regulated, high-quality clinical trials."
          <C n={1} />
        </P>
        <P>Let me walk through each study, because the details matter more than the summary.</P>
        <H3>Study one: knee pain (2021)</H3>
        <P>
          The knee study was a retrospective chart review at a single clinic in Orlando, Florida,
          covering one year, 2019 to 2020. Seventeen patients had received an injection of BPC-157
          into the knee joint, in some cases combined with a second peptide, thymosin beta-4.
          Sixteen were reached by phone for a follow-up survey, most of them six months to a year
          after their injection. Twelve had received BPC-157 alone, and eleven of those twelve
          reported significant improvement. Four had received both peptides, and three reported
          improvement. Overall, 14 of 16 patients reported relief.
          <C n={26} /> Those numbers look impressive until you consider the design. There was no
          control group. The patients were asked, by phone, months later, to recall their pain
          before the injection and to rate how much it helped. No validated measure of pain,
          function, or stiffness was used, and the authors themselves note that no specific tools
          measured function, quality of life, or activities of daily living. The patients had
          different causes of knee pain, including conditions that tend to fluctuate. And the
          injections were given and evaluated at the same clinic. A reader who knows the placebo
          literature will recognize this pattern: when you ask people who chose an injectable
          treatment and paid for it whether it helped, a large majority say yes, whatever the
          treatment.
        </P>
        <H3>Study two: interstitial cystitis (2024)</H3>
        <P>
          The second study enrolled twelve women between the ages of 39 and 76, all with moderate to
          severe interstitial cystitis, a painful bladder condition, who had not responded to the
          one approved oral drug. They underwent cystoscopy and received injections of a compounded
          BPC-157 product around the area of inflammation during a single procedure. Ten of the
          twelve reported complete resolution of symptoms after one treatment, and the other two
          reported about 80 percent improvement, assessed with a patient-reported global response
          questionnaire. No one dropped out and no adverse events were reported.
          <C n={27} /> The result is striking, and I would not dismiss it. It is also a pilot study
          without a control group, run at a private clinic, using a self-reported outcome, in a
          condition notorious for variable symptoms and placebo response. It is a signal that might
          justify a controlled trial. It is not evidence that the treatment works.
        </P>
        <H3>Study three: intravenous safety (2025)</H3>
        <P>
          The third study is described by its authors as the first to assess intravenous BPC-157 in
          humans. It enrolled two people, a man aged 58 and a woman aged 68, both of whom had
          received intravenous BPC-157 before the study. They received infusions on consecutive
          days, with blood work before and after, and no measurable effects were seen on the tested
          markers of heart, liver, kidney, and thyroid function or on blood glucose, and no side
          effects were reported.
          <C n={28} /> I am glad the study was done and I do not doubt its good faith. But a safety
          conclusion from two people who had already used the product is not a safety conclusion any
          regulator, or any careful clinician, would rely on. A drug that causes serious harm in one
          patient in a thousand would pass this test about 998 times out of 1,000.
        </P>
        <H3>What the three studies have in common</H3>
        <P>
          It is worth noticing a pattern the reviews themselves point to. All three studies share
          the same first author, E. Lee, and were conducted in private clinics in Florida, and all
          three were published in the same journal,{" "}
          <em>Alternative Therapies in Health and Medicine</em>.<C n={[26, 27, 28]} /> That does not
          make them wrong. It does mean that the entire human literature rests on one clinical
          group's experience and has never been independently reproduced. A second 2026 systematic
          review, looking at the orthopedic literature, put it in similar terms: the human
          musculoskeletal evidence is limited to one small retrospective, uncontrolled case series
          without validated outcome measures, and validated dosing, pharmacokinetic, and long-term
          safety data are lacking, so routine clinical use cannot currently be recommended.
          <C n={29} />
        </P>
        <Fig
          src={npImg}
          alt="A female nurse practitioner in her 50s at a tidy home-office desk in Wisconsin reading printed pages of a medical journal article with a highlighter, laptop open, snowy backyard visible through the window"
          caption="The honest reading of the human literature takes about ten minutes, because there is so little of it."
        />
        <H3>The real-world data: what a large health-system dataset can and cannot tell us</H3>
        <P>
          One more source deserves attention because it looks at people in ordinary life rather than
          in a study. The 2026 analysis of clinical notes I described earlier identified 1,039
          patients with confirmed documented BPC-157 use. Among the 354 for whom the direction of
          response could be determined, improvement was documented in 79 percent, but almost all of
          those reports, 263 of 279 in the subset assessed, were patient-reported rather than
          independently verified. When the authors compared BPC-157 users with matched patients
          starting a corticosteroid injection, platelet-rich plasma, or a non-aspirin
          anti-inflammatory drug, there was no significant difference in documented improvement. The
          authors were careful to add that the study cannot estimate effectiveness, that the timing
          of documentation did not match the start of treatment, and that placebo or contextual
          effects, spontaneous recovery, ordinary healing over time, regression to the mean,
          concurrent treatments, and selective reporting could account for the reports in part or
          entirely. Adverse events were documented infrequently, which the authors describe as
          likely under-reported signals of unknown incidence.
          <C n={23} />
        </P>
        <P>
          I quote that caveat at length because it is one of the more candid passages in this
          literature, and it comes from the people doing the analysis. Let me translate it into
          clinical language. Musculoskeletal pain waxes and wanes. People tend to seek treatment
          when their pain is at its worst, which means that on average it will improve afterward
          regardless of what they do, a phenomenon statisticians call regression to the mean. Most
          soft-tissue injuries improve with time. Many people who try a peptide are also changing
          their exercise, sleep, and diet at the same time, and a substantial number are combining
          it with other drugs. And an injectable treatment that is expensive, hard to obtain, and
          endorsed by trusted friends is exactly the kind of treatment that produces a strong
          placebo response. In a 2026 review of peptides in sports medicine, the authors explicitly
          discuss the placebo effect as a mediator of peptide efficacy and note how social media
          amplifies it.
          <C n={30} /> Reports of improvement are what we would expect to see whether or not the
          compound works. That is the problem with testimonials, mine and everyone else's.
        </P>
        <Callout title="What the human evidence supports, in one paragraph">
          <p>
            Three small studies by one clinical group, with a combined 30 participants and no
            control groups, report that most patients felt better and no one was harmed. Two
            independent systematic reviews, one searching through June 2026, conclude the certainty
            of evidence is very low and that BPC-157 should not be used outside regulated trials. A
            large real-world analysis found no difference in documented improvement compared with
            ordinary treatments and could not attribute any benefit to the peptide.
          </p>
        </Callout>
      </section>

      {/* Section 8 */}
      <section id="the-safety-picture">
        <H2>The Safety Picture: What We Know, What We Do Not, and What We Worry About</H2>
        <P>
          Safety is the question you asked, so let me answer it in layers, from the most solid to
          the most speculative. I will separate what is documented, what is plausible but unproven,
          and what is simply unknown, because those three categories are constantly collapsed in
          online conversation, and the collapsing is where both false reassurance and false alarm
          come from.
        </P>
        <H3>What is documented: there is no adequate human safety data</H3>
        <P>
          FDA's own description of BPC-157 on its list of compounding substances of concern states,
          in language I will quote because it is so plain, that compounded drugs containing BPC-157
          "may pose risk for immunogenicity for certain routes of administration and may have
          complexities with regard to peptide-related impurities and active pharmaceutical
          ingredient (API) characterization," that FDA "has identified no, or only limited,
          safety-related information for the proposed routes of administration," and that
          "therefore, the agency lacks sufficient information to know whether the drug would cause
          harm when administered to humans."
          <C n={31} /> A note on that page's status, because it is easy to misread. BPC-157 was
          placed in what FDA calls category 2, a list of substances nominated for compounding that
          raise significant safety concerns, and by April 2026 FDA's page listed it among substances
          previously in category 2 whose nominations had been withdrawn by the nominators. FDA kept
          its description of the safety concerns on the page.
          <C n={31} /> A withdrawn nomination is a procedural status. It is not a safety clearance.
        </P>
        <P>
          The 2025 musculoskeletal systematic review is equally direct: "No clinical safety data
          were found."
          <C n={16} /> That statement is not an accusation of harm. It is a statement that the
          question has not been answered.
        </P>
        <H3>What is plausible but unproven: the theoretical concerns</H3>
        <P>
          Several theoretical risks come up repeatedly in the medical literature, and I think you
          deserve to know them without exaggeration. The first is angiogenesis and cancer. BPC-157
          is proposed to work, in part, by promoting new blood vessel formation. New blood vessel
          formation is also something tumors depend on to grow. Cleveland Clinic's physician review
          of BPC-157 puts the concern this way: researchers worry that BPC-157 may also promote
          cancer growth, but "it's a theoretical concern" and "More research is needed to rule the
          possibility in or out."
          <C n={32} /> A 2026 review of injectable biohacking drugs lists pathological angiogenesis
          and carcinogenesis among the potential risks of unregulated peptides, alongside
          cardiovascular stress and supraphysiological hormonal signaling for other compounds.
          <C n={12} /> The Zagreb group argues the opposite, that BPC-157 modulates angiogenesis and
          has anti-tumor effects in animals.
          <C n={24} /> Both sides are making arguments from laboratory data. In a clinical setting,
          with a patient in front of me, I treat a theoretical risk in the direction of cancer as a
          reason for particular caution in women with a personal history of cancer, a strong family
          history, or an unresolved abnormal finding, and as a reason to say plainly that no one can
          currently tell them it is safe.
        </P>
        <P>
          The second theoretical concern is immune reaction. FDA's language about immunogenicity
          means that a synthetic peptide, especially one contaminated with related impurities from
          the manufacturing process, can provoke the immune system to produce antibodies, which can
          in turn cause allergic or other immune reactions or alter how a drug behaves. FDA also
          flags the complexity of characterizing the active ingredient and its impurities.
          <C n={31} /> A related issue is that for gray-market products there is no assurance that
          the vial contains the intended sequence at all.
        </P>
        <H3>The product problem: what is actually in the vial</H3>
        <P>
          If I had to name the most probable source of harm to a woman in Michigan or Wisconsin who
          uses a peptide, I would not name the molecule. I would name the product. Cleveland
          Clinic's review, quoting its physician, makes the distinction clearly: there is the safety
          of the actual compound, and there is the safety of the places you get it from, and they
          are different questions. The review notes that there is no guarantee that a product sold
          online is actually BPC-157, no guarantee about its purity, and that it could be expired or
          contaminated.
          <C n={32} /> A 2026 review of orthopedic peptides raises the same concerns about product
          identity, purity, concentration, sterility, and manufacturing consistency.
          <C n={29} />
        </P>
        <P>
          We do have some evidence about what happens when researchers test gray-market injectables,
          although not for BPC-157 specifically, and I want to be clear about that. In a 2024 study
          in <em>JAMA Network Open</em>, researchers test-bought semaglutide from six illegal online
          vendors that sold it without a prescription. Only three of the six products ever arrived,
          and three vendors ran non-delivery scams demanding an additional $650 to $1,200 for
          supposed customs fees. The products that did arrive scored 8 or 9 out of 22 on an
          international checklist for counterfeit medicines, compared with 22 for genuine Ozempic.
          One sample had elevated endotoxin, a marker of bacterial contamination. Every sample
          contained semaglutide, but the purity was only 7 to 14 percent against an advertised 99
          percent, and the measured content exceeded the labeled amount by 29 to 39 percent, meaning
          a user could receive up to 39 percent more drug per injection than the label stated.
          <C n={33} /> The study was small and the product was semaglutide, not BPC-157. But it is a
          rare direct test of what a woman receives when she orders an injectable peptide from an
          online seller with no prescriber involved, and the findings are a useful warning. A 2026
          case report described a man with type 1 diabetes who developed ketosis requiring
          intravenous insulin and fluids after injecting an online-purchased product marketed as
          retatrutide, with the authors noting that composition, purity, and dose accuracy were
          uncertain, and that causation could not be established because he also had a Shigella
          infection.
          <C n={34} /> And a 2020 analysis of seized preparations in Europe found that two unknown
          suspicious samples contained the research peptides Selank and Semax, neither of which had
          completed clinical trials, and that such peptides were freely available online as
          lyophilized powders for injection.
          <C n={35} />
        </P>
        <Fig
          src={parcelImg}
          alt="A plain unmarked brown cardboard shipping box and a small padded envelope on the snowy front steps of a Michigan home on a gray winter afternoon"
          caption="A package with no printing, no label, and no pharmacy behind it is the opposite of a regulated medication."
        />
        <H3>The injection problem</H3>
        <P>
          Most BPC-157 sold today is meant to be injected. FDA's warning letters to peptide sellers
          in 2026 include a paragraph I think every woman considering a peptide should read. FDA
          wrote that these products "are especially concerning from a public health perspective
          because injectable drug products can pose risks of serious harm to users," and that
          injectable products "are delivered directly into the body, sometimes directly into the
          bloodstream, and therefore, bypass some of the body's key defenses against toxins and
          microorganisms that can lead to serious and life-threatening conditions."
          <C n={9} /> Your skin and your gut are barriers that evolved to keep microbes and toxins
          out. An injection goes around both. If the product, the water used to dilute it, the vial
          stopper, or the technique is contaminated, the result can be a local abscess, a
          bloodstream infection, or something worse.
        </P>
        <P>
          Michigan has a sobering and specific reason to take this seriously. In 2012,
          methylprednisolone acetate steroid injections prepared by a single compounding pharmacy in
          Massachusetts were contaminated with fungus, and the resulting national outbreak of fungal
          meningitis and other infections caused 741 reported cases and 55 deaths in 20 states as of
          May 2013. Michigan was hit hardest. The state reported 261 cases, including 16 deaths.
          Only 13 percent of the potentially contaminated vials were shipped to Michigan, yet the
          state accounted for 52 percent of the spinal and paraspinal infections and 29 percent of
          the deaths, a disproportion that CDC investigators noted might be partly explained by more
          active case finding, since clinicians at St. Joseph Mercy Hospital in Ann Arbor offered
          MRI scans to injected patients even without symptoms.
          <C n={10} /> FDA itself cites the same outbreak, more than 750 infections and more than 60
          deaths in 20 states, when it explains why compounded drugs, which are not reviewed by FDA
          for safety, effectiveness, or quality before they reach patients, deserve careful
          oversight.
          <C n={36} />
        </P>
        <P>
          I do not raise that outbreak to suggest that every compounded peptide is dangerous or that
          a licensed compounding pharmacy cannot do excellent work. Many do. I raise it because the
          specific risk, a contaminated injectable made outside the oversight that applies to
          approved drugs, is not hypothetical in Michigan. Hundreds of Michigan families lived it.
          The lesson is that where an injectable comes from matters as much as what it contains.
        </P>
        <H3>Reported adverse events</H3>
        <P>
          FDA staff told the July 2026 advisory committee that the agency had received three adverse
          event reports following BPC-157 injection. One described a woman aged 55 who had nine days
          of redness and swelling around the injection site, although she was also using an
          injectable thymosin product. Another described a man aged 28 who developed shortness of
          breath after an injection of BPC-157 acetate and went to an emergency room. FDA cautioned
          that it was unclear whether the events were attributable to BPC-157, and that its ability
          to interpret such reports is limited by missing information and by confounding factors
          such as other medicines.
          <C n={5} /> Three reports is a small number, but a voluntary reporting system captures
          only a fraction of what happens, and the analysis of clinical notes I described earlier
          characterizes documented adverse events as infrequent but probably under-reported.
          <C n={23} /> Absence of reports is not evidence of safety, and a handful of reports is not
          evidence of danger. They are signals that need a proper trial to resolve.
        </P>
        <H3>Combining peptides with other drugs</H3>
        <P>
          One feature of real-world use that complicates everything is that people rarely use
          BPC-157 alone. In the health-system analysis, more than half of documented users were also
          using other agents, including testosterone, anti-inflammatory drugs, a second peptide, or
          corticosteroids.
          <C n={23} /> Cleveland Clinic's review points out that because BPC-157 has not undergone
          large clinical trials, we cannot be sure how it interacts with other medications,
          supplements, or substances.
          <C n={32} /> Stacked products multiply the unknowns. If something goes wrong, no one can
          say which component was responsible, and if something seems to work, no one can say
          either.
        </P>
        <H3>Special situations: pregnancy, breastfeeding, cancer history, and chronic illness</H3>
        <P>
          Since there are no adequate human safety data at all, there are none for pregnancy,
          breastfeeding, or the many chronic conditions common in midlife. That is not a claim of
          harm. It is a claim of ignorance, and ignorance is a poor basis for exposing a fetus, an
          infant, or a body managing cancer, autoimmune disease, kidney disease, liver disease, or
          heart disease. If you are pregnant, trying to conceive, breastfeeding, undergoing or
          recovering from cancer treatment, living with a hormone-sensitive condition, or managing a
          serious chronic illness, the sensible position is that this is not the time to experiment,
          and your treating team should know about any peptide you have already used.
        </P>
        <H3>Absence of evidence is not evidence of absence</H3>
        <P>
          The most common argument I hear from women who use peptides, and from friendly clinics
          that provide them, is some version of "no one I know has had a problem." I understand how
          persuasive that is. I have two responses. First, small uncontrolled experience cannot
          detect uncommon harms. If a complication occurs in one person in five hundred, a group of
          twenty friends will almost never see it. Second, the people who would report a problem, to
          a friend or to a regulator, are a self-selected minority. As FDA's own reviewers pointed
          out, they cannot interpret what they cannot see. A drug earns trust by being tested in
          enough people, on a protocol designed to look for harm, by investigators who are not paid
          by the outcome. That has not happened yet for BPC-157, and the honest summary of its
          safety is neither "dangerous" nor "safe." It is "unknown, in a product category with
          documented quality problems, delivered by a route that carries inherent risks."
        </P>
      </section>

      {/* Section 8b */}
      <section id="how-drug-development-normally-works">
        <H2>How Drug Development Normally Works, and Where BPC-157 Sits</H2>
        <P>
          It is easier to see how unusual the BPC-157 situation is once you know what the normal
          path looks like. FDA describes the clinical stage of drug development as a series that
          runs from early, small-scale studies to late-stage, large-scale studies, and it lays out
          the numbers plainly.
          <C n={37} />
        </P>
        <Table
          head={["Stage", "Who takes part", "What it is for", "How many drugs move on, per FDA"]}
          rows={[
            [
              "Preclinical",
              "Cells and animals",
              "Basic questions about safety and activity before any human exposure",
              "Not applicable",
            ],
            [
              "Phase 1",
              "20 to 100 healthy volunteers or people with the condition",
              "How the drug behaves in the body, the doses people can tolerate, and acute side effects",
              "About 70 percent move to the next phase",
            ],
            [
              "Phase 2",
              "Up to several hundred people with the condition",
              "Additional safety data and early signs of whether the drug helps. Typically not large enough to show benefit",
              "About 33 percent move to the next phase",
            ],
            [
              "Phase 3",
              "300 to 3,000 people with the condition",
              "Whether the drug offers a treatment benefit to a specific population, and most of the safety data, including less common side effects that earlier studies could miss",
              "About 25 to 30 percent move to the next phase",
            ],
            [
              "Phase 4",
              "Several thousand people after approval",
              "Safety monitoring in everyday use",
              "Not applicable",
            ],
          ]}
        />
        <P>
          Two lines in FDA's description are worth underlining. The first is that phase 2 studies
          "aren't large enough to show whether the drug will be beneficial." The second is that
          phase 3 studies "provide most of the safety data," because earlier studies may fail to
          detect less common side effects.
          <C n={37} /> Put those against what we know about BPC-157. The human literature is, at
          best, a few small pilot reports, comparable in size to the earliest stage of the process,
          but without the structure that makes that stage informative, since none had a control
          group, none used standardized outcome measures, and none has been independently
          replicated. A 2026 review states that BPC-157 has no completed phase II trial.
          <C n={2} /> That means the step that would tell us whether it works has not been
          completed, and the step that would tell us about less common harms has not begun.
        </P>
        <P>
          The sentence I would most like you to take away from this section is the one about
          uncommon side effects, because it explains why the argument "nobody I know has had a
          problem" cannot settle the question. A harm that occurs in one person in a thousand would
          typically appear only in a phase 3 trial, or in post-market surveillance after approval.
          Those mechanisms do not yet exist for BPC-157, so the harms that matter most are exactly
          the ones that cannot yet be seen.
        </P>
        <P>
          Nothing here is a reason to think BPC-157 will fail. Roughly a third of drugs move on from
          phase 2 to phase 3, and a quarter to a third of those go on from phase 3 toward approval,
          and a 2022 review of clinical drug development puts the overall failure rate at about 90
          percent.
          <C n={[37, 25]} /> Most failures have promising preclinical data, as BPC-157 does. The
          point is that the odds that apply to every other promising compound apply here too, and
          the process exists to find out which side of the odds a given compound is on. Using it
          before that is known means taking part in the experiment without the protections of one.
        </P>
      </section>

      {/* Section 8c */}
      <section id="how-to-read-a-peptide-study">
        <H2>How to Read a Peptide Study in Ten Minutes</H2>
        <P>
          You do not need a medical degree to evaluate the evidence for a product, and some of the
          most useful questions are plain ones. Women who learn to ask them become far harder to
          mislead with marketing, which is a skill that lasts well beyond peptides. Here is the
          routine I use, along with how the BPC-157 human reports and two well-designed trials
          compare.
        </P>
        <Table
          head={["Question", "The BPC-157 human reports", "A trial you can rely on (examples)"]}
          rows={[
            [
              "Was there a control group?",
              "No control group in any of the three studies",
              "Yes. The gluteal tendinopathy trial compared exercise, an injection, and no treatment. The knee osteoarthritis trial compared semaglutide with placebo",
            ],
            [
              "Was treatment assigned at random?",
              "No. Retrospective reviews of patients who chose the treatment, and small pilot studies",
              "Yes. Both trials randomized participants",
            ],
            [
              "Were the people assessing outcomes blinded?",
              "Mostly self-reported by patients who knew they had received the peptide. The two-person intravenous pilot also checked blood markers",
              "The gluteal trial was single blinded. The knee trial was double blind and placebo controlled",
            ],
            [
              "How many people?",
              "16, 12, and 2, for a total of 30",
              "204 in the gluteal trial. 407 in the knee trial",
            ],
            [
              "How long was follow-up?",
              "From about three days to about a year, collected by phone recall in the knee study",
              "52 weeks in the gluteal trial. 68 weeks in the knee trial",
            ],
            [
              "Were validated outcome measures used?",
              "The knee study's authors state no specific tools were used to measure function or quality of life",
              "Standard pain and function scales",
            ],
            [
              "Who did the work, and was it repeated independently?",
              "The same first author and journal for all three, at private clinics in Florida. No independent replication",
              "Multisite trials, in two Australian cities for the gluteal trial and 61 sites in 11 countries for the knee trial, published in the BMJ and the New England Journal of Medicine",
            ],
            [
              "Were harms looked for systematically?",
              "Mostly informally. The two-person pilot checked blood markers, but no study followed enough people for long enough to detect uncommon harms",
              "Yes. The knee trial reported serious adverse events and discontinuations by group",
            ],
          ]}
        />
        <P>
          The facts in that table come from the published trial reports themselves.
          <C n={[26, 27, 28, 38, 39]} /> I chose two well-regarded trials as comparisons because
          they show what the contrast looks like, not because they are perfect. Every trial has
          limitations, including the two I cite.
        </P>
        <H3>A few habits that serve you well</H3>
        <OL>
          <li>
            <strong>Check the species.</strong> When a site says "studies show," find out whether
            the studies were in rats, in cells, or in people. A great deal of peptide marketing
            quietly relies on that ambiguity.
          </li>
          <li>
            <strong>Look at the denominator.</strong> "Ninety percent improved" means something very
            different when the group is ten people than when it is a thousand, and very different
            again when there is no comparison group.
          </li>
          <li>
            <strong>Ask what the comparison was.</strong> Improvement over time is not the same as
            improvement compared with doing nothing, or compared with a sham. Most pain improves
            with time.
          </li>
          <li>
            <strong>Notice who reported the outcome.</strong> If the person who gave the treatment,
            or the patient who paid for it and knew what they got, is the only judge, the result is
            vulnerable to expectation.
          </li>
          <li>
            <strong>Notice who paid and who benefits.</strong> Funding and financial relationships
            do not invalidate a study, but they are part of how to weigh it.
          </li>
          <li>
            <strong>Ask whether anyone else has found the same thing.</strong> Replication by
            independent groups is the most important test of whether a finding is real.
          </li>
          <li>
            <strong>Be wary of "peer reviewed" as a magic phrase.</strong> It means that someone
            reviewed the paper before publication. It says nothing about whether the design could
            answer the question, and journals vary enormously in rigor.
          </li>
          <li>
            <strong>Distinguish plausibility from proof.</strong> A mechanism that makes biological
            sense, such as promoting blood vessel growth to help a tendon heal, is a reason to run a
            trial. It is not a result.
          </li>
        </OL>
        <P>
          If a seller or a clinic can answer these questions honestly about a product, you may be
          dealing with someone who respects your intelligence. If the answers are evasive, a pile of
          testimonials, or a link to a laboratory study in animals, you have learned something
          important about the person who is asking you to trust them.
        </P>
      </section>

      {/* Section 9 */}
      <section id="how-bpc-157-is-regulated-in-2026">
        <H2>How BPC-157 Is Regulated in the United States Right Now</H2>
        <P>
          If the research picture is thin, the regulatory picture is crowded, and it has moved
          quickly enough in 2026 that even people who follow it closely have trouble keeping the
          sequence straight. I will lay it out in order, and I will be careful to separate what
          happened from what people say happened, because the second category is the source of a
          great deal of confusion in the clinics and ads you may encounter.
        </P>
        <H3>Starting point: it is not an approved drug</H3>
        <P>
          BPC-157 has no FDA approval for any use. A medicine becomes approved after a sponsor
          submits evidence from controlled human trials and FDA reviews it for safety,
          effectiveness, and manufacturing quality. That has not happened here. The only legal route
          by which a prescription form of an unapproved substance can reach a patient is
          compounding, in which a state-licensed pharmacist or physician prepares a medication for
          an individual patient. Federal law places conditions on what compounders can use. Under
          section 503A of the Federal Food, Drug, and Cosmetic Act, state-licensed pharmacists and
          physicians may compound only with bulk drug substances that comply with a United States
          Pharmacopeia or National Formulary monograph if one exists, or that are components of
          FDA-approved drugs, or that appear on FDA's list of bulk drug substances that can be used
          in compounding, known as the 503A bulks list. In addition, the substance must come with a
          valid certificate of analysis and be made by an establishment registered with FDA.
          <C n={40} /> BPC-157 has no monograph, is not a component of an approved drug, and is not
          on the 503A bulks list. That is the legal gap at the center of this story.
        </P>
        <P>
          For years FDA managed substances that had been nominated for the list through an interim
          policy that sorted them into categories. Substances in category 1 could be compounded with
          enforcement discretion under certain conditions. Substances in category 2 were those where
          FDA had identified significant safety risks. FDA had placed BPC-157 and a number of
          related peptides in category 2. By April 22, 2026, FDA's page listed BPC-157 and many of
          those peptides in a separate table of substances previously in category 2 whose
          nominations had been withdrawn by the nominators, with FDA's description of the safety
          concerns still attached to each entry.
          <C n={31} /> A reader who sees "withdrawn" and concludes "cleared" has made an
          understandable mistake, and some sellers lean on that confusion. The category change did
          not add BPC-157 to the bulks list or declare it safe.
        </P>
        <H3>July 23 and 24, 2026: the advisory committee</H3>
        <P>
          The next event was a two-day meeting of FDA's Pharmacy Compounding Advisory Committee in
          Silver Spring, Maryland, which was asked to consider whether seven popular peptides should
          be added to the 503A bulks list. The meeting was unusual in several ways, according to
          reporting by the Regulatory Affairs Professionals Society. In June, FDA had added eight
          new members to the committee, many of whom reportedly had ties to prescribing or promoting
          peptides, which prompted concern among some FDA staff, and just before the meeting FDA
          added several temporary voting members with academic, clinical research, pain, and
          substance use backgrounds. FDA's own staff reviewed the evidence and recommended against
          adding any of the peptides, citing safety and efficacy concerns. In its briefing package,
          staff wrote of a "lack of evidence to support the effectiveness of BPC-157" as a treatment
          for ulcerative colitis, which was the indication the committee was considering.
          <C n={5} />
        </P>
        <P>
          The committee voted anyway. It voted 8 to 6 with one abstention to recommend BPC-157,
          specifically for ulcerative colitis, and also recommended KPV for wound treatment and
          inflammatory conditions, and by the end of the two-day meeting, according to an analysis
          by the law firm DLA Piper, it had voted to recommend adding six of the seven peptides to
          the list while FDA staff recommended against all seven.
          <C n={[5, 41]} /> The discussion was candid. One member, Elizabeth Rebello of MD Anderson
          Cancer Center, pointed to the "lack of efficacy data and randomized controlled trials."
          Another, Bill Zamboni, said "there are too many unknowns about this product." A member who
          voted yes, David Pope, said, "I voted yes because it's time to put this decision back in
          the hands of the physician and pharmacist."
          <C n={5} /> You can read those three sentences as a fair summary of the whole debate.
          Notice also what the vote was about. It concerned ulcerative colitis, a gut condition, not
          shoulder pain, not sleep, not perimenopause, and not any of the indications women are most
          often sold peptides for.
        </P>
        <P>
          A committee vote is advisory. As DLA Piper pointed out, a vote does not place a substance
          on the bulks list, formal notice-and-comment rulemaking is required for that, and FDA has
          previously declined to follow its advisory committees.
          <C n={41} /> The FDA Law Blog added a perspective on timing: after fifteen years, only six
          bulk substances have been moved from FDA's interim list to the 503A bulks list through the
          required rulemaking, so waiting for a final rule on these peptides could take a long time.
          <C n={42} />
        </P>
        <H3>October 28 to 30, 2026: the HHS enforcement notice</H3>
        <P>
          The most consequential step came from the Department of Health and Human Services rather
          than from FDA. A notice from HHS, filed on October 28 over the name of Secretary Robert F.
          Kennedy, Jr., appeared in the Federal Register on October 30, 2026 under the title
          "Enforcement Discretion Policy Regarding 503A Compounding Using Certain Peptide Bulk Drug
          Substances." In it, HHS said it "does not intend to take enforcement action against a
          State-licensed pharmacy, Federal facility, or licensed physician compounding a drug
          product using a peptide bulk drug substance found in Appendix A," pending FDA rulemaking
          on the bulks list. The notice calls the policy a draft, invited public comment for two
          weeks after publication, states that it "does not establish any rights for any person and
          is not binding on HHS or the public," and reserves the right to revisit the policy "if,
          among other things, a safety signal or product quality issue arises with a compounded drug
          product within the scope of this policy." The notice also states, in a sentence that every
          consumer should read, that "Compounded drugs are not FDA-approved, which means FDA does
          not review their safety, effectiveness, or quality before they are marketed."
          <C n={6} />
        </P>
        <P>
          Appendix A names six peptides: BPC-157, epitalon, KPV, MOTS-c, semax, and TB-500.
          According to the FDA Law Blog's detailed reading of the appendices, the policy applies
          only when specific conditions are met, which include restricting each peptide to
          particular forms and routes (for BPC-157 acetate, subcutaneous, intramuscular, oral, and
          topical forms), allowing only an FDA-cleared syringe as a co-packaged device, requiring
          that the original manufacturer of the ingredient be FDA-registered and follow current good
          manufacturing practice, requiring a certificate of analysis that identifies the
          manufacturing site and includes testing that the blog describes as more onerous than what
          compounders currently rely on, requiring reporting of serious adverse events and product
          quality problems to FDA and to the states, requiring a label stating "This is a compounded
          drug product. Not for resale," and allowing only a single active ingredient, which
          excludes the "stack" blends you will see advertised. The same analysis notes that HHS
          expects limited compounding under these safeguards to discourage the use of "research use
          only" peptides from foreign manufacturers, and that the policy makes no mention of FDA's
          own position.
          <C n={42} />
        </P>
        <Table
          head={["What the HHS notice does", "What it does not do"]}
          rows={[
            [
              "Says HHS does not intend to take enforcement action against state-licensed pharmacies, federal facilities, and licensed physicians that compound six named peptides, if listed conditions are met",
              "Approve BPC-157 or any of the other five peptides, or find them safe or effective",
            ],
            [
              "Applies only to products made by licensed compounders, in listed forms, from registered manufacturers, with testing and reporting",
              'Protect "research use only" vials sold by websites, which are not made or dispensed by a licensed compounder',
            ],
            [
              "Remains in effect until FDA completes rulemaking on the bulks list, unless HHS revisits it",
              "Add any peptide to the 503A bulks list, which requires formal rulemaking",
            ],
            [
              "Is a statement about federal enforcement priorities",
              "Override state pharmacy law. State boards can set stricter rules",
            ],
            [
              "Acknowledges that compounded drugs are not reviewed by FDA for safety, effectiveness, or quality",
              "Change what the research shows. For BPC-157 there is still no completed phase II trial and no validated human dose",
            ],
          ]}
        />
        <H3>What this means for you, in practical terms</H3>
        <UL>
          <li>
            <strong>It is not an approval.</strong> "HHS will not enforce" and "FDA approved" are
            very different statements, and any clinic or ad that blurs them is misleading you. A
            2026 law firm analysis described the policy as "a conditional interim pathway, substance
            by substance and route by route, not a blanket green light."
            <C n={42} />
          </li>
          <li>
            <strong>Many products on the market do not appear to meet the conditions.</strong>{" "}
            Requirements such as an FDA-registered ingredient manufacturer, a detailed certificate
            of analysis, and a licensed compounder are not met by a vial from a website. Whether a
            given pharmacy's product meets them is something you can ask about directly.
          </li>
          <li>
            <strong>The policy can change.</strong> HHS expressly reserved the right to revisit it
            if a safety signal or product quality problem emerges.
            <C n={6} />
          </li>
          <li>
            <strong>States can and do decide differently.</strong> In mid-November, the Kentucky
            Board of Pharmacy announced that it would enforce its existing compounding rule as
            written and would not grant waivers for compounding the six peptides, and that the
            federal policy does not change what Kentucky law allows, including for out-of-state
            pharmacies shipping into the state, according to a law firm analysis of the decision.
            <C n={43} /> I have not found a comparable statement from the Michigan Board of Pharmacy
            or the Wisconsin Pharmacy Examining Board specifically about BPC-157. That absence cuts
            both ways. It does not mean your state has authorized these products, and it does not
            mean it has forbidden them. It means you must ask the pharmacy and your prescriber how
            they are complying with your state's law, which I explain in the Michigan and Wisconsin
            sections below.
          </li>
        </UL>
        <P>
          I want to add one more observation that will not make me popular with everyone. The
          regulatory story of 2026 is, in part, a story about a disagreement between FDA's career
          scientists and the political leadership of HHS about how much evidence should be required
          before a compound is made more widely available. Reasonable people disagree about where
          that line belongs, and I do not think it is my place to adjudicate a political fight. But
          as a clinician, I am responsible for the part of the question that does not depend on who
          wins the fight. Whether the rules end up stricter or looser, the evidence about whether
          BPC-157 helps or harms women remains what it is, which is very limited. A change in
          enforcement posture does not change a single data point about a peptide.
        </P>
      </section>

      {/* Section 10 */}
      <section id="research-use-only-and-the-gray-market">
        <H2>"Research Use Only" Vials and the Gray Market</H2>
        <P>
          Women often ask me, sometimes sheepishly, about the other way to get a peptide, the
          websites that sell small vials of freeze-dried powder labeled "for research use only" or
          "not for human consumption." I want to treat this directly, because the stakes are highest
          here and the marketing is the most slippery.
        </P>
        <H3>What the label really means to FDA</H3>
        <P>
          The disclaimer is a legal fig leaf, and FDA has stopped treating it as anything else. In a
          warning letter dated August 24, 2026, to a company selling peptides online, FDA stated
          that the company's products, which included tirzepatide, semaglutide, retatrutide, and
          several other peptides, were unapproved new drugs. In a footnote that has been quoted
          widely among regulatory lawyers, FDA wrote that despite statements marketing the products
          "for research use only" and "not for human or animal consumption," evidence from the
          website "establishes that your products are intended to be drugs for human use," and that
          "in addition, you market bacteriostatic water alongside a 'peptide guide' and 'peptide
          calculator,' resources that collectively provide the means to prepare an injectable drug
          for human administration."
          <C n={9} /> That footnote is worth reading twice. A seller that offers a vial, a diluent,
          and a calculator that tells you how to inject it is, in FDA's view, selling a drug for
          people and calling it a chemical. Other sellers received warning letters the same day, and
          the agency had issued earlier ones, including a letter dated March 31, 2026 that used the
          same reasoning about "Research Use Only" labels.
          <C n={[44, 45]} />
        </P>
        <H3>Why the label should matter to you, not just to lawyers</H3>
        <P>
          Here is the practical point. Everything that makes a regulated medicine reliable depends
          on a chain of accountability. A licensed manufacturer is inspected. A licensed pharmacy is
          inspected and employs a pharmacist legally responsible for what leaves the building. A
          prescriber with a license on the line has examined you and assumes responsibility for the
          decision. Each link can be checked. In the gray market, every link is missing or
          invisible. The seller may be an individual, a shell company, or an overseas operation. The
          manufacturer is unknown. No pharmacist reviewed your history for interactions. No
          clinician is monitoring you. If the vial turns out to be underdosed, overdosed,
          contaminated, or something else entirely, there is no one to hold accountable and, often,
          no way even to find out.
        </P>
        <P>
          The studies I described earlier show how this plays out in a related market. When
          researchers purchased injectable semaglutide from illegal online sellers, only half of the
          orders arrived, some sellers ran outright scams, the products that did arrive failed a
          counterfeit checklist, and purity and dose differed substantially from what was
          advertised.
          <C n={33} /> A published case report described a man hospitalized with ketosis after
          injecting an online-purchased product labeled retatrutide, with the authors noting that
          purity and dose accuracy were uncertain.
          <C n={34} /> The 2025 and 2026 orthopedic reviews both flag product identity, purity,
          sterility, and consistency as the central practical concerns for BPC-157 and its
          relatives.
          <C n={[29, 16]} /> I have no evidence that every research-use-only vial is bad. I have a
          strong argument that no buyer can tell the difference between a good one and a bad one,
          and that the downside of being wrong includes an infection or a poisoning.
        </P>
        <Fig
          src={vialsImg}
          alt="Rows of small clear glass laboratory vials with plain unlabeled caps in a metal rack on a clean white laboratory bench"
          caption="Two vials that look identical can contain different substances at different strengths. Without a licensed pharmacy behind them, you cannot know."
        />
        <H3>What the sellers do not tell you</H3>
        <UL>
          <li>
            A "certificate of analysis" posted on a website is not the same as a certificate tied to
            the lot in your hand, issued by an independent laboratory you can identify.
          </li>
          <li>
            "Third-party tested" is a phrase with no legal definition. Ask who tested it, when, for
            what, and whether the report matches your lot number.
          </li>
          <li>
            "Made in a GMP facility" or "pharmaceutical grade" is a claim, not a license. FDA has
            repeatedly treated such claims in compounding advertising as misleading when they imply
            FDA approval or review, and a late-2026 FDA sweep of telehealth companies made the same
            point about claims such as "FDA-registered."
            <C n={46} />
          </li>
          <li>
            Reviews on the seller's own site, social media testimonials, and "athlete endorsements"
            are marketing, not evidence.
          </li>
          <li>
            Stacks and blends, multiple peptides in one vial, are not covered by the HHS policy,
            which allows only a single active ingredient.
            <C n={42} />
          </li>
        </UL>
        <P>
          If a seller's website describes the product as a research chemical and, in the same
          breath, explains how to inject it into yourself, that is not a loophole. It is a warning
          sign about the seller's honesty.
        </P>
      </section>

      {/* Section 11 */}
      <section id="how-compounding-works">
        <H2>How Compounding Works, and What a Legitimate Compounded Product Looks Like</H2>
        <P>
          Because the HHS policy depends on the idea of a licensed compounder, it is worth
          understanding what that term really means and what separates a trustworthy compounding
          pharmacy from a poor one. Compounding is a legitimate and valuable part of pharmacy. It
          lets a pharmacist prepare a dose or form that is not commercially available, such as a
          liquid for a patient who cannot swallow tablets or a dye-free preparation for a patient
          with an allergy. The word on its own is not a red flag, and many compounding pharmacists
          do careful, excellent work. The issue is what is being compounded and under what
          safeguards.
        </P>
        <H3>503A and 503B</H3>
        <P>
          FDA describes two compounding frameworks created by the Drug Quality and Security Act,
          enacted November 27, 2013 in response to the 2012 fungal meningitis outbreak. Under
          section 503A, traditional compounding pharmacies prepare drugs for individual patients
          based on valid patient-specific prescriptions, and their products are exempt from FDA
          approval, from current good manufacturing practice requirements, and from labeling with
          adequate directions for use. Under section 503B, a voluntary category of "outsourcing
          facilities" is subject to current good manufacturing practice requirements, is inspected
          by FDA on a risk-based schedule, and must report adverse events, and these facilities can
          distribute compounded drugs either on a patient-specific prescription or in response to a
          provider's order for office use.
          <C n={36} /> A critical sentence from FDA's own overview bears repeating: compounded drugs
          are not FDA-approved, which means FDA does not review these drugs to evaluate their
          safety, effectiveness, or quality before they reach patients.
          <C n={36} />
        </P>
        <P>
          Many peptides marketed to consumers are prepared by 503A pharmacies, which are overseen
          primarily by state boards of pharmacy. That is why state law is so important in this
          story, and why the next two sections are about Michigan and Wisconsin specifically.
        </P>
        <Fig
          src={cleanroomImg}
          alt="A pharmacist in full sterile gown, hair cover, mask and gloves working at a laminar airflow hood inside a pharmacy cleanroom, stainless steel surfaces and bright clinical lighting"
          caption="Sterile compounding is done in a controlled cleanroom by trained staff. That is a very different thing from reconstituting a vial in a kitchen."
        />
        <H3>A note on the phrase "FDA-registered"</H3>
        <P>
          You will see sellers and telehealth companies advertise that their products come from an
          "FDA-registered pharmacy." In late 2026 FDA addressed that phrase directly. Reporting on a
          batch of 28 warning letters sent on November 24, 2026 to telehealth companies offering
          compounded GLP-1 drugs described FDA's objections: only outsourcing facilities register
          with FDA, ordinary 503A pharmacies have no such registration requirement, and registration
          "does not constitute FDA approval of a facility, its compounding processes, or its
          compounded drug products." The letters also objected to claims that compounded drugs were
          "clinically proven," to the display of a telehealth company's logo on a vial label
          implying it was the compounder, and to claims that a pharmacy was inspected or held to
          strict standards, and FDA indicated that a disclaimer does not cure a misleading overall
          impression.
          <C n={46} /> Those letters involved compounded GLP-1 products, not peptides like BPC-157,
          and I mention them because the same marketing patterns appear around peptides and the same
          lesson applies. Advertising language that sounds regulatory is not the same as a
          regulatory finding.
        </P>
        <H3>What a careful compounded product should come with</H3>
        <UL>
          <li>
            <strong>A prescription from a licensed prescriber who has evaluated you.</strong> A
            "consultation" that is a web form followed by an automatic approval is not an
            evaluation.
          </li>
          <li>
            <strong>A dispensing pharmacy you can identify and verify</strong>, with a pharmacist
            you can speak to, and a state license that appears in your state's lookup.
          </li>
          <li>
            <strong>A label that identifies the product as compounded</strong>, names the
            ingredient, the strength, the pharmacy, a lot or batch identifier, and a beyond-use
            date.
          </li>
          <li>
            <strong>Written instructions and pharmacist counseling</strong> about storage, handling,
            and what to do if something goes wrong.
          </li>
          <li>
            <strong>A clear answer to how the pharmacy sources its ingredient</strong>, including
            whether the manufacturer is FDA-registered and whether the certificate of analysis ties
            to your lot. Under the HHS notice, these are exactly the conditions a compounder must
            meet to fall within the policy.
            <C n={42} />
          </li>
          <li>
            <strong>A plan for monitoring and for reporting problems</strong>, including to FDA's
            MedWatch program.
            <C n={47} />
          </li>
        </UL>
        <P>
          If a provider or pharmacy cannot or will not answer these questions plainly, you have your
          answer about whether to proceed. A good one will welcome them.
        </P>
      </section>

      {/* Section 11b */}
      <section id="oral-and-topical-forms">
        <H2>What About Oral and Topical BPC-157?</H2>
        <P>
          A natural question, especially from women who are uneasy about injecting themselves, is
          whether a capsule or a cream is a safer way to use BPC-157. The question is reasonable,
          and the answer has several parts. I want to give you what is known without suggesting that
          the answer is a loophole.
        </P>
        <P>
          Capsules and topical products are widely advertised, and the HHS notice lists oral and
          topical dosage forms alongside subcutaneous and intramuscular injection for BPC-157
          acetate.
          <C n={42} /> The literature supports one distinctive feature of the compound, which is
          that it has been reported to be unusually stable in gastric juice and to show activity in
          animals by oral, parenteral, and topical routes.
          <C n={2} /> That is one reason oral products have a following. But two cautions apply.
        </P>
        <UL>
          <li>
            <strong>
              Human evidence for oral and topical forms is, as far as I can find, absent.
            </strong>{" "}
            The three published human studies all involved injections: into a knee joint, around the
            wall of the bladder, and into a vein.
            <C n={1} /> I have not found a published human study of an oral or topical BPC-157
            product that would tell us how much is absorbed, whether it reaches the target tissue,
            or whether it does anything.
          </li>
          <li>
            <strong>Avoiding the needle does not avoid the product problem.</strong> An oral or
            topical product sold by an unlicensed seller has the same questions about identity,
            purity, and dose as an injectable. Contamination risk by injection is different from
            contamination risk by mouth, and I would not claim one is zero, but the question "what
            is actually in this capsule?" is just as hard to answer. FDA's warning letters addressed
            injectable products in particular because injection bypasses the body's defenses, and an
            oral route does reduce that specific concern.
            <C n={9} /> It does not address identity, purity, or whether the product works.
          </li>
        </UL>
        <P>
          If you are drawn to an oral form because you are worried about injecting yourself, I would
          treat that as a useful instinct, not as a reason to relax the other questions. The
          sequence is the same. Ask what the product is, who made it, who is accountable, what the
          evidence is for your specific use, and what a clinician who knows you thinks. A capsule of
          unknown content is not safer than a vial of unknown content simply because it is easier to
          swallow.
        </P>
      </section>

      {/* Section 12 */}
      <section id="what-applies-in-michigan">
        <H2>What Applies to You in Michigan</H2>
        <Fig
          src={superiorImg}
          alt="Rocky shoreline of Lake Superior near Marquette, Michigan at sunrise with calm water, smooth stones in the foreground and a soft pink and gold sky"
          caption="From Marquette to Monroe, the same Michigan pharmacy law covers a product that arrives at your door."
        />
        <P>
          Women in Michigan live under a particularly clear statute when it comes to who may supply
          them with a compounded medication, and I find it reassuring that the rule is plain. It is
          also a rule that many sellers, and some patients, are not aware of. Under section 17748 of
          the Michigan Public Health Code, "to do business in this state, a pharmacy, manufacturer,
          wholesale distributor, or wholesale distributor-broker, whether or not located in this
          state, must be licensed under this part." The same section adds that a person that
          provides compounding services must be licensed as a pharmacy or manufacturer and, if a
          pharmacy, authorized to provide compounding services, and that an outsourcing facility
          must be licensed as a pharmacy.
          <C n={7} />
        </P>
        <P>
          Read that with a skeptical eye toward the marketing you may see, and three practical
          consequences follow.
        </P>
        <OL>
          <li>
            <strong>
              An out-of-state pharmacy that ships to you in Michigan needs a Michigan license.
            </strong>{" "}
            The words "whether or not located in this state" are doing the work. A pharmacy in
            Florida, Texas, or Arizona that dispenses into Michigan is doing business in Michigan.
            It should appear in Michigan's license lookup, and you are entitled to check.
          </li>
          <li>
            <strong>Compounding is a separately authorized activity.</strong> A pharmacy license
            alone is not enough. The statute requires authorization to provide compounding services,
            which means a pharmacy that compounds should be able to show you that authorization.
          </li>
          <li>
            <strong>The statute has no category for a website that sells a vial.</strong> A seller
            that is not a licensed pharmacy, a licensed manufacturer, or a licensed wholesale
            distributor is not a licensed participant in the supply chain, and it is certainly not a
            compounding pharmacy.
          </li>
        </OL>
        <P>
          I want to be careful about what I am not saying. I am not offering legal advice, and I am
          not claiming that this statute resolves every question about a particular peptide. Whether
          a particular compounded product is lawful also depends on federal law, which is what the
          503A rules and the HHS notice address. I am saying that if a product is not coming from a
          pharmacy that Michigan has licensed, you have identified a serious problem before you have
          even asked about the peptide.
        </P>
        <H3>Michigan's tools for checking</H3>
        <P>
          Michigan's Department of Licensing and Regulatory Affairs runs the Michigan Professional
          Licensing User System, called MiPLUS, and its public page offers a "Verify a License" tool
          and a "File a Complaint" link.
          <C n={48} /> Use the first one for the prescriber, and for the pharmacy, before you do
          anything else. If you have a complaint about a business that sold you something, the
          Michigan Department of Attorney General's Consumer Protection team accepts complaints
          online or by phone at 877-765-8388. The office describes its role as informally mediating
          complaints, writing to the business and requesting a response, and it states that it
          cannot act as a private attorney on your behalf.
          <C n={49} /> If you believe you have been injured by a product, report it to FDA's
          MedWatch program and tell your clinician.
          <C n={47} /> And if you or someone else may have taken too much of something or has an
          unexpected reaction, poison help is free, confidential, and available at 1-800-222-1222.
          <C n={50} />
        </P>
        <H3>The Michigan memory</H3>
        <P>
          I mentioned the 2012 fungal meningitis outbreak in the safety section, and I come back to
          it because it is part of how many Michigan clinicians and families think about injectable
          compounded products. The CDC report on the Michigan investigation notes that four pain
          management facilities in the state received 2,225 of the roughly 17,000 vials from the
          three contaminated lots, that 2,537 injections of contaminated product had been
          administered to Michigan residents, and that Michigan accounted for 167 of the 320 spinal
          or paraspinal infections without meningitis nationally.
          <C n={10} /> There is no hint in that history that compounding pharmacists are
          untrustworthy as a group. There is a clear lesson that the oversight surrounding an
          injectable matters, that harm from a contaminated injectable can appear weeks after the
          injection, and that the people most likely to spot a pattern of harm are clinicians who
          know what their patients are taking.
        </P>
        <H3>What I see in the Michigan market</H3>
        <P>
          When I searched public directories in December 2026, I found clinics, wellness centers,
          and weight-loss practices in cities across Michigan advertising BPC-157, in injectable and
          oral forms and sometimes combined with other peptides. I am not naming any of them, and I
          want to be clear that I have not evaluated any of them, so nothing here is a judgment
          about a particular business. Directories are also not reliable sources, since many of them
          are marketing platforms. The point is simply that these products are available to you,
          locally, from businesses that look professional and that you might reasonably assume are
          fully regulated. Whether a given business is licensed, whether its prescriber evaluated
          you, where its product comes from, and whether it meets the conditions in the HHS notice
          are all questions you can ask, and the answers will tell you far more than the website.
        </P>
      </section>

      {/* Section 13 */}
      <section id="what-applies-in-wisconsin">
        <H2>What Applies to You in Wisconsin</H2>
        <Fig
          src={telehealthWiImg}
          alt="A woman in her 50s wearing headphones on a video call with a clinician on a laptop at a kitchen table in a rural Wisconsin farmhouse, a red barn and autumn fields visible through the window"
          caption="From a farmhouse in Dane County to a cottage near Door County, telehealth has made prescribers in other states feel next door. Licensing still follows where you are."
        />
        <P>
          Wisconsin has a long-standing structure for pharmacy regulation, and its rules about
          out-of-state pharmacies parallel Michigan's in the ways that matter to you. The Wisconsin
          Department of Safety and Professional Services houses the Pharmacy Examining Board, which
          operates under Wisconsin Statutes chapter 450, and the Department's board page lists
          "Pharmacy (In-State)" and "Pharmacy (Out-of-State)" as separate credentials the board
          oversees.
          <C n={51} /> That second category exists for a reason. Section 450.065 of the Wisconsin
          Statutes has long provided that a pharmacy located in another state may not ship, mail, or
          otherwise deliver a prescribed drug or device to a person in Wisconsin unless the pharmacy
          is licensed by the board, and that the pharmacy must show that it is licensed in the state
          where it is located. Because I could not retrieve the current statute text directly from
          the Legislature's website, I am describing the provision as it appears in published
          versions of the statute, and I would encourage you to read the current text at the link in
          the references.
          <C n={8} />
        </P>
        <P>
          Pharmacy practice in Wisconsin, including compounding, is governed by chapter 450 of the
          statutes and by the Board's administrative rules. I have not found a Wisconsin Board
          statement addressing BPC-157 or the other five peptides in the HHS notice, and I am not
          going to speculate about what the Board will decide. What that means in practice is that
          you should treat the question of how a particular pharmacy is complying with Wisconsin
          rules as a live one, and ask the pharmacy and your prescriber to explain it.
        </P>
        <H3>Wisconsin's tools for checking</H3>
        <P>
          The Department's home page offers a "Look Up a Credential" tool for checking whether a
          health care professional or pharmacy is licensed in Wisconsin and a separate "Look up
          Orders and Discipline" tool that shows board orders, which can reveal whether a license
          has ever been limited or disciplined.
          <C n={52} /> If you have a problem with a business, the Wisconsin Department of
          Agriculture, Trade and Consumer Protection operates a toll-free consumer protection
          hotline at (800) 422-7128.
          <C n={53} /> As in Michigan, report any adverse reaction to FDA's MedWatch and call
          1-800-222-1222 for poison help.
          <C n={[47, 50]} />
        </P>
        <H3>Rural and northern Wisconsin</H3>
        <P>
          Consider the woman in Vilas County or the Upper Peninsula who is ninety minutes from the
          nearest orthopedic practice and three hours from a major medical center. For her, a
          telehealth offer that promises an expert and a package in the mail is not just convenient,
          it can feel like the only option, and I understand why. That is exactly the situation in
          which verification matters most, because she has the fewest local clinicians to ask for a
          second opinion. If you live in a part of Wisconsin or Michigan where access is limited,
          the tools above work just as well from your kitchen table, and a short call to a
          pharmacist, even one you reach by phone, costs nothing. I discuss how to use that option
          in the verification section below, and our{" "}
          <SL to="/wisconsin-telehealth">Wisconsin telehealth</SL> and{" "}
          <SL to="/michigan-telehealth">Michigan telehealth</SL> pages describe how we deliver care
          across both states.
        </P>
      </section>

      {/* Section 14 */}
      <section id="telehealth-med-spas-and-ads">
        <H2>Telehealth Platforms, Clinics, and Med Spas: Who Is Actually Prescribing?</H2>
        <Fig
          src={telehealthMiImg}
          alt="A woman in her mid 40s on a sofa in a cozy Michigan lake cottage living room holding a tablet for a telehealth visit with tall pine trees and a gray lake visible through the window"
          caption="A legitimate telehealth visit looks like an unhurried conversation with a licensed clinician, not a form and a checkout button."
        />
        <P>
          The other thing that has changed in the last three years is how peptides reach you. A
          decade ago, a woman interested in an unusual injectable would have needed to find a
          specialized clinic. Today she can encounter an offer within a social media feed, answer a
          few questions on a form, and receive a product by mail. The convenience is real, and some
          telehealth providers do excellent work. But the model also creates specific
          vulnerabilities that are worth knowing.
        </P>
        <H3>What regulators are saying about this market</H3>
        <P>
          In 2026, FDA sent two large rounds of warning letters to telehealth companies selling
          compounded GLP-1 drugs, the weight-loss class that has, so far, been the center of this
          advertising boom. On March 3, 2026 the agency announced warning letters to 30 telehealth
          companies over what it described as illegal marketing of compounded GLP-1s.
          <C n={54} /> On November 24, 2026, the agency signed 28 more. A legal analysis of those
          letters described the recurring objections: telehealth brands displayed on vial labels
          implying they were the compounder, claims of being "FDA-registered," claims of being
          "FDA-approved" or "FDA-licensed," "clinically proven" and similar claims, and quality
          guarantees about partner pharmacies, with FDA signaling that website disclaimers do not
          cure a misleading overall impression. Four of the companies were also cited for selling
          retatrutide, a drug that FDA has not approved.
          <C n={46} /> These letters involved GLP-1 products, not BPC-157, and I do not want to
          stretch what they show. I include them because they illustrate how a regulator reads
          advertising from this industry. If the marketing language of a company that sells you an
          injectable sounds like a regulatory finding, FDA has said it often is not.
        </P>
        <H3>What a real evaluation looks like</H3>
        <P>
          If I could change one thing about the way women encounter peptides, it would be to make a
          real clinical evaluation, not a checkout flow, the gatekeeper. A real evaluation has
          features you can recognize. The clinician asks about your history, medications,
          supplements, and prior reactions. They ask what symptom you are trying to treat and
          consider other explanations for it. They tell you that the product is not FDA-approved,
          explain what is and is not known about it, discuss alternatives, and tell you honestly
          what the risks are. They examine or review the relevant labs or imaging when appropriate.
          They are licensed to practice in the state where you are physically located and they tell
          you who they are. And they tell you what they will do if something goes wrong.
        </P>
        <H3>Questions worth asking any clinic, telehealth company, or med spa</H3>
        <OL>
          <li>
            Who exactly will prescribe this, and what is that person's license type and license
            number in my state?
          </li>
          <li>Will I speak with that person, and how much time will the evaluation take?</li>
          <li>
            Which pharmacy will fill the prescription, and can I look up its license in Michigan or
            Wisconsin?
          </li>
          <li>
            Is this product FDA-approved? If not, what exactly is the evidence for the use you are
            recommending, and where can I read it?
          </li>
          <li>
            Does the pharmacy meet the conditions in the HHS enforcement notice, including an
            FDA-registered ingredient manufacturer and a certificate of analysis tied to my lot?
          </li>
          <li>What are the known and unknown risks, and what happens if I have a reaction?</li>
          <li>
            What are the alternatives, including approved treatments and non-drug options, and why
            are you recommending this one first?
          </li>
          <li>Is this part of a bundle, subscription, or package, and what happens if I stop?</li>
          <li>Do you have a financial relationship with the pharmacy or the manufacturer?</li>
          <li>Will you coordinate with my primary care clinician?</li>
        </OL>
        <P>
          I do not expect every legitimate clinician to answer every question with a fully
          satisfying document. But I do expect them to answer without irritation, and I consider
          irritation, evasiveness, or an urgency to "lock in" a price a clear sign to step back. A
          good clinic is comfortable being questioned.
        </P>
        <H3>Bundles, "optimization" programs, and stacks</H3>
        <P>
          Many peptide offerings come as part of a broader "optimization" package that may include
          testosterone, growth hormone secretagogues, thyroid medication, supplements, intravenous
          infusions, and several peptides at once. The health-system analysis I described earlier
          found that more than half of documented BPC-157 users were also using other agents such as
          testosterone, anti-inflammatory drugs, TB-500, or corticosteroids.
          <C n={23} /> Packages have commercial logic, since they raise the revenue per patient and
          make it harder to compare prices. They also make it nearly impossible to know which
          component is doing what, which means neither you nor the clinician can tell whether
          anything is working or what is causing a side effect. The simplest rule I know is to
          change one thing at a time, and to be wary of any plan that changes eight.
        </P>
      </section>

      {/* Section 15 */}
      <section id="how-to-verify-a-prescriber-and-a-pharmacy">
        <H2>How to Verify a Prescriber, a Pharmacy, and a Product</H2>
        <Fig
          src={licenseImg}
          alt="Over-the-shoulder view of a woman in her late 40s at a laptop on a tidy desk in a Madison, Wisconsin apartment in the evening, comparing two browser windows with a notebook and pen beside her"
          caption="Verification takes about fifteen minutes and is the single most protective thing you can do."
        />
        <P>
          I would like you to leave this guide able to do something concrete, so here is a
          verification routine that takes about fifteen minutes and works in either state. It does
          not require any medical knowledge. It requires patience and a willingness to be slightly
          annoying to a salesperson.
        </P>
        <H3>Step 1: Identify the prescriber and look up the license</H3>
        <P>
          Ask for the full name, license type, and license number of the person who will prescribe.
          In Michigan, use the "Verify a License" tool on the MiPLUS page. In Wisconsin, use the
          "Look Up a Credential" tool on the Department of Safety and Professional Services site.
          <C n={[48, 52]} /> Confirm that the license is active, that it is held by the person who
          gave you the name, that it is the type of license they claim (physician, nurse
          practitioner, physician assistant), and that it covers the state where you will be when
          you receive care. In Wisconsin, also use the orders and discipline lookup to check for
          board actions.
          <C n={52} /> If the license does not appear, or the name does not match, stop.
        </P>
        <H3>Step 2: Identify the pharmacy and look up its license</H3>
        <P>
          Ask for the name and address of the dispensing pharmacy. Look it up in the same tools. A
          pharmacy shipping into Michigan should hold a Michigan license regardless of where it is
          located, and a pharmacy shipping into Wisconsin should hold a Wisconsin license as an
          out-of-state pharmacy.
          <C n={[7, 51]} /> A pharmacy that cannot show you either, or that tells you it does not
          need one, has told you what you need to know.
        </P>
        <H3>Step 3: Ask the pharmacist, not the salesperson</H3>
        <P>
          Call the pharmacy and ask to speak with a pharmacist. A licensed pharmacist is
          professionally accountable for what leaves the building and will usually be glad to
          answer. Ask whether the peptide is compounded in-house or purchased from another source,
          where the active ingredient comes from, whether the ingredient manufacturer is registered
          with FDA, whether a certificate of analysis ties to your specific lot, how sterility is
          assured, and how they handle adverse event reporting. If you have a local pharmacist you
          trust, you can also bring the product information to them and ask what they think. A
          pharmacist at your local counter is among the most underused clinical resources in either
          state.
        </P>
        <Fig
          src={pharmacistImg}
          alt="A woman in her 50s speaking with a friendly pharmacist across the counter of a small-town Wisconsin pharmacy while the pharmacist explains something on a tablet"
          caption="A pharmacist can often tell you more in five minutes than a website can in five pages."
        />
        <H3>Step 4: Read the label and packaging</H3>
        <UL>
          <li>
            The label should name the product, the strength, the pharmacy, a lot or batch number, a
            beyond-use date, and storage instructions.
          </li>
          <li>
            It should state that the product is compounded. Under the HHS notice, a covered product
            must carry the statement "This is a compounded drug product. Not for resale."
            <C n={42} />
          </li>
          <li>
            It should come in sterile, sealed packaging with a clear chain of custody. Unlabeled
            vials, handwritten labels, or products with a brand name that does not match the
            pharmacy on the label are red flags.
          </li>
          <li>
            You should receive written instructions, and you should be able to reach someone who can
            answer questions.
          </li>
        </UL>
        <H3>Step 5: Check what the evidence is for your specific reason</H3>
        <P>
          Ask the prescriber to show you the evidence for the specific condition you want to treat,
          not a general reference to "studies." If the answer is a rat study, a testimonial, or the
          pharmacy's own brochure, you have your answer. If the answer is one of the small human
          studies I described, you can now read it and ask the questions I have raised about design,
          size, and independence. A clinician confident in their recommendation will not be
          bothered.
        </P>
        <H3>Step 6: Keep records</H3>
        <P>
          Write down the product name, lot number, pharmacy, prescriber, dose, dates, and any
          symptoms you notice. Photograph the label. If a problem occurs, those details are what
          allow your clinician, FDA, and the pharmacy to understand what happened and to protect
          other women. Keep the records in the same notebook you use for your questions.
        </P>
        <Callout title="If you discover a problem">
          <p>
            Contact your clinician promptly and tell them exactly what you took and when. Report the
            event to FDA through MedWatch.
            <C n={47} /> If it is an emergency, such as trouble breathing, swelling of the face or
            throat, fever with a hot, spreading, painful injection site, or severe headache, call
            911. For possible overdose or a questionable reaction, call poison help at
            1-800-222-1222.
            <C n={50} /> In Michigan, consumer complaints about a business can go to the Attorney
            General at 877-765-8388, and licensing complaints through MiPLUS. In Wisconsin, consumer
            complaints can go to the DATCP hotline at (800) 422-7128, and licensing questions to the
            Department of Safety and Professional Services.
            <C n={[49, 48, 53, 52]} />
          </p>
        </Callout>
      </section>

      {/* Section 15b */}
      <section id="michigan-and-wisconsin-quick-reference">
        <H2>Your Michigan and Wisconsin Quick Reference</H2>
        <P>
          For convenience, here is the practical information from this section in one place. Print
          it, save it, or send it to the friend in your group chat.
        </P>
        <Table
          head={["If you want to...", "In Michigan", "In Wisconsin"]}
          rows={[
            [
              "Check that a clinician or pharmacy is licensed",
              'MiPLUS "Verify a License" tool, from the Department of Licensing and Regulatory Affairs',
              '"Look Up a Credential" on the Department of Safety and Professional Services website',
            ],
            [
              "See whether a license has been disciplined",
              "MiPLUS license verification shows status and any action. File complaints through MiPLUS",
              '"Look up Orders and Discipline" on the Department of Safety and Professional Services website',
            ],
            [
              "Know the law on out-of-state pharmacies",
              "Michigan Public Health Code section 333.17748: pharmacies must be licensed to do business in Michigan whether or not they are located here",
              "Wisconsin Statutes section 450.065 and the Pharmacy Examining Board's Pharmacy (Out-of-State) credential",
            ],
            [
              "Make a consumer complaint about a business",
              "Attorney General Consumer Protection: 877-765-8388, or the online complaint form",
              "Department of Agriculture, Trade and Consumer Protection hotline: (800) 422-7128",
            ],
            [
              "Report a bad reaction to a medicine or product",
              "FDA MedWatch, and tell your clinician",
              "FDA MedWatch, and tell your clinician",
            ],
            [
              "Get poison help for a possible overdose or reaction",
              "1-800-222-1222",
              "1-800-222-1222",
            ],
            [
              "Get help if you are thinking about harming yourself",
              "Call or text 988",
              "Call or text 988",
            ],
          ]}
        />
        <P>
          The sources for each row are cited in the sections above.
          <C n={[7, 48, 49, 52, 51, 8, 53, 47, 50]} /> The 988 line is the national Suicide and
          Crisis Lifeline, and it is a number worth having in your phone whatever else you do.
        </P>
      </section>

      {/* Section 16 */}
      <section id="the-other-peptides-women-are-offered">
        <H2>The Other Peptides Women Are Being Offered</H2>
        <P>
          BPC-157 is the headline, but it rarely travels alone. If you walk into a clinic that
          offers it, or scroll long enough on a feed that promotes it, you will meet a cast of
          related products with names that read like license plates. I think it helps to see them
          side by side, with what FDA and the peer-reviewed literature actually say about each,
          because a pattern emerges that is more informative than any one entry. The statements
          below come from FDA's own pages on compounding substances, from product labels, and from
          review articles, and where I quote FDA I am quoting its description of the substance on
          the page listing bulk substances that may present significant safety risks, current as of
          April 22, 2026.
          <C n={31} />
        </P>
        <Table
          head={[
            "Peptide",
            "Usually marketed for",
            "What FDA, labels, and reviews say",
            "Status in plain terms",
          ]}
          rows={[
            [
              "TB-500",
              'Tissue repair, recovery, "tendon healing"',
              "FDA has not identified any human exposure data on drug products containing the thymosin beta-4 fragment. A 2026 orthopedic review notes TB-500 is a distinct seven amino acid fragment of thymosin beta-4 that is often conflated with the full-length protein, with direct musculoskeletal evidence limited to cells and rodents.",
              "Unapproved. One of the six peptides named in the HHS enforcement notice.",
            ],
            [
              "GHK-Cu (copper peptide)",
              'Skin, hair, "anti-aging"',
              "For injectable routes, FDA states compounded products may pose risk for immunogenicity because of aggregation and impurities, and that human data to inform safety are limited. Topical cosmetic products are a separate category.",
              "Unapproved as an injectable drug.",
            ],
            [
              "CJC-1295",
              'Muscle, fat loss, sleep, "growth hormone support"',
              "FDA identified serious adverse events associated with CJC-1295, including increased heart rate and a systemic vasodilatory reaction, with limited clinical data.",
              "Unapproved.",
            ],
            [
              "Ipamorelin, GHRP-2, GHRP-6, ibutamoren",
              'Muscle, recovery, "anti-aging"',
              "As of April 2026, FDA still listed these in category 2, its list of substances with significant safety risks. For ibutamoren it cited a randomized trial in hip fracture recovery terminated early because of a potential signal of congestive heart failure. For ipamorelin, it cited a published study identifying serious adverse events including death with intravenous use.",
              "Unapproved. Currently on FDA's safety-risk list.",
            ],
            [
              "Tesamorelin (Egrifta)",
              "Belly fat",
              "FDA-approved for reducing excess abdominal fat in HIV-infected adults with lipodystrophy. The label states it is not indicated for weight loss management and that long-term cardiovascular safety has not been established.",
              "Approved for one narrow use. Sellers who offer it online are not offering the approved product.",
            ],
            [
              "MOTS-c, SS-31",
              'Energy, "mitochondrial health," longevity',
              "FDA has not identified any human exposure data on drug products containing MOTS-c. An FDA warning letter in August 2026 listed a vendor's SS-31 product as an unapproved new drug.",
              "Unapproved. MOTS-c is named in the HHS enforcement notice.",
            ],
            [
              "Epitalon",
              "Longevity, sleep",
              "FDA has not identified safety-related information regarding epitalon for the proposed route, and stated it lacks sufficient information to know whether it would cause harm.",
              "Unapproved. Named in the HHS enforcement notice.",
            ],
            [
              "KPV",
              "Gut and skin inflammation",
              "FDA has not identified any human exposure data on drug products containing KPV by any route.",
              "Unapproved. Named in the HHS enforcement notice.",
            ],
            [
              "Semax, Selank",
              "Focus, mood, anxiety",
              "FDA states it lacks information about safety of selank in humans and has limited safety information for semax. A 2020 European analysis found both in seized preparations, noting they had not completed clinical trials.",
              "Unapproved. Semax is named in the HHS enforcement notice.",
            ],
            [
              "DSIP (emideltide)",
              "Sleep",
              "FDA has not identified safety-related information for the proposed route and lacks information to know whether it would cause harm.",
              "Unapproved. Not among the six in the HHS notice.",
            ],
            [
              "PT-141 (bremelanotide)",
              "Libido",
              "Approved only as Vyleesi for premenopausal women with acquired, generalized hypoactive sexual desire disorder. The label says it is not indicated for postmenopausal women or men and is contraindicated in uncontrolled hypertension or known cardiovascular disease. An FDA letter in August 2026 cited a vendor's PT-141 vials as an unapproved new drug.",
              "Approved product exists for a narrow group. Vials sold online are not that product.",
            ],
            [
              "AOD-9604",
              "Fat loss",
              "FDA identified serious adverse events that may be associated with AOD-9604, though causality is not clear, and found no or limited safety information.",
              "Unapproved.",
            ],
            [
              "Melanotan II",
              "Tanning",
              "FDA cited published case reports of serious adverse events including melanoma, posterior reversible encephalopathy syndrome, sympathomimetic toxidrome, and priapism.",
              "Unapproved.",
            ],
            [
              "Retatrutide",
              "Weight loss",
              "FDA states retatrutide is not approved and is not eligible for its interim policy on compounding. In 2026 it cited several telehealth and online sellers. A published case report described ketosis after an online-purchased product labeled retatrutide.",
              "Unapproved. Still in research.",
            ],
          ]}
        />
        <P>
          The statements in the table come from FDA's listing of compounding substances with safety
          concerns,
          <C n={31} /> the labels for Egrifta and Vyleesi,
          <C n={[14, 13]} /> FDA's August 2026 warning letter,
          <C n={9} /> the FDA's discussion of retatrutide in its late-2026 telehealth letters,
          <C n={46} /> the 2026 orthopedic review of TB-500,
          <C n={29} /> a 2020 analysis of seized preparations,
          <C n={35} /> and a 2026 case report.
          <C n={34} /> The HHS notice names the six peptides covered by its policy.
          <C n={6} />
        </P>
        <P>
          Three observations from that table seem worth making explicit. First, the phrase that
          recurs in FDA's descriptions is some version of "FDA lacks sufficient information to know
          whether the drug would cause harm." That is not a finding of harm. It is the regulator's
          honest summary of what is missing, and it is the same sentence for peptide after peptide.
          Second, where FDA does have information about harm, it is concerning, and it is
          concentrated in the growth hormone releasing group, with reports ranging from increased
          heart rate to heart failure signals. Third, the approved peptides on the list, tesamorelin
          and bremelanotide, are approved for narrow, specific groups under strict labels, which is
          the opposite of the broad "optimization" pitch you will hear for the unapproved versions.
        </P>
        <P>
          When a clinic offers you several of these at once, it is worth asking yourself an
          arithmetic question. If no single one of these substances has been through a controlled
          trial for the use you are being sold, what is the evidence for the combination? The honest
          answer is none, and a combination also removes your ability to tell what is helping and
          what is hurting.
        </P>
      </section>

      {/* Section 17 */}
      <section id="joint-and-tendon-pain-what-works">
        <H2>Joint and Tendon Pain: What Actually Has Trial Evidence</H2>
        <Fig
          src={hikeImg}
          alt="A woman in her early 50s on a forested hiking trail in northern Wisconsin in autumn pausing with one hand on her knee, trekking poles in hand, golden birch and maple leaves around her"
          caption="Wisconsin and Michigan women are active people, and midlife joints are a common reason a good season ends early."
        />
        <P>
          Since musculoskeletal recovery is the use for which BPC-157 is most heavily marketed, I
          want to spend real time on what the evidence supports for those problems. This is where
          the conversation often changes, because the honest picture is more encouraging than the
          peptide marketing implies. Most of the best-supported treatments are not exotic. They are
          also, frankly, not as exciting as an injection, and I understand why they are underused.
        </P>
        <H3>Step one: find out what is actually wrong</H3>
        <P>
          "Joint pain" and "tendon pain" are descriptions, not diagnoses. The woman with an achy
          shoulder might have rotator cuff tendinopathy, adhesive capsulitis, arthritis in the
          joint, a pinched nerve in the neck, or referred pain from somewhere else. The woman with
          lateral hip pain might have trochanteric bursitis or, more often than people realize,
          gluteal tendinopathy. The woman with knee pain might have osteoarthritis, a meniscus
          problem, patellofemoral pain, or something inflammatory. Each of these has different
          evidence-based treatments, and several look nothing like each other. A peptide injected
          into a joint that is not the source of the pain cannot help, and a symptom that is not
          explained is a reason to see a clinician, not to try a product. Pain that is accompanied
          by fever, redness and heat in a joint, unexplained weight loss, numbness or weakness, pain
          at night that does not ease, or a history of cancer needs prompt medical evaluation.
        </P>
        <H3>Menopause and joint pain</H3>
        <P>
          Because so many of the women reading this are in or near the menopausal transition, a note
          on that connection. As noted earlier, a 2010 review found that more than half of women
          around menopause experience arthralgia, and it concluded that hormone replacement therapy
          has been shown to have some benefit in easing arthralgia associated with the transition
          and can be considered in women with distressing vasomotor symptoms, while simple
          analgesia, weight loss, and physical exercise should be encouraged, particularly for women
          with underlying osteoarthritis, and that fatigue, poor sleep, sexual dysfunction, and
          depression, which commonly accompany the transition, should be addressed.
          <C n={18} /> I would not read that as promising that hormone therapy cures joint pain, and
          the evidence for that specific benefit is modest. I would read it as a reminder that joint
          pain in a woman in her late forties or fifties is not always a local problem. It may be
          part of a systemic transition, and treating hot flashes, sleep, and mood may help it. Our
          guides to{" "}
          <PL slug="menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin">
            menopause after fifty
          </PL>{" "}
          and{" "}
          <PL slug="hot-flashes-night-sweats-women-michigan-wisconsin">
            hot flashes and night sweats
          </PL>{" "}
          go through the full range of treatment options.
        </P>
        <H3>Exercise is the best-supported treatment, and it is not a consolation prize</H3>
        <P>
          The 2019 American College of Rheumatology and Arthritis Foundation guideline for
          osteoarthritis of the hand, hip, and knee made strong recommendations for exercise, for
          weight loss in people with knee or hip osteoarthritis who are overweight or obese, for
          self-efficacy and self-management programs, for tai chi, for canes, for bracing in certain
          situations, and for topical and oral anti-inflammatory drugs. It also made a strong
          recommendation for intra-articular glucocorticoid injections in knee osteoarthritis.
          <C n={55} /> Notice that the list contains things that sound unglamorous alongside a
          medication that is injected into a joint, and that the guideline placed them on the same
          level of confidence.
        </P>
        <P>
          For tendon problems, one randomized trial deserves to be better known, especially among
          women. In a 2018 <em>BMJ</em> trial, Mellor and colleagues enrolled 204 people with
          gluteal tendinopathy, a common cause of lateral hip pain. The participants were 35 to 70
          years old, and 167 of them were women, with a mean age of nearly 55. They were randomized
          to one of three groups: a physiotherapist-led program of education and exercise over eight
          weeks, a single corticosteroid injection, or a wait and see approach. At eight weeks, 51
          of 66 in the education and exercise group reported a successful outcome, compared with 38
          of 65 in the injection group and 20 of 68 in the wait and see group, and at 52 weeks the
          education and exercise group still did better than the injection group, with 51 of 65
          reporting success compared with 36 of 63.
          <C n={38} /> A program of education and exercise beat an injection and beat doing nothing,
          in a group that looks a lot like the women reading this.
        </P>
        <P>
          A 2023 meta-analysis of 110 studies and nearly 4,000 participants examined how to dose
          resistance exercise for tendinopathy across the rotator cuff, Achilles, lateral elbow,
          patellar, and gluteal tendons. The authors found consistent patterns that higher
          intensity, using added external load rather than body weight alone, and lower frequency,
          less than daily, were associated with greater average effects, although they emphasized
          that exercise dose is poorly reported in this literature and the volume of training showed
          no clear relationship.
          <C n={56} /> In clinical practice, that is a reason to work with a physical therapist who
          can load a tendon progressively and watch for flare-ups, rather than to rest it
          indefinitely or to push it blindly.
        </P>
        <Fig
          src={ptImg}
          alt="A physical therapist gently guiding a woman in her mid 50s through a supported single-leg squat exercise in a bright outpatient physical therapy clinic"
          caption="Progressive loading, guided by someone who can adjust it, is the best-supported treatment for most tendon problems."
        />
        <Fig
          src={strengthImg}
          alt="A woman in her early 50s lifting dumbbells with good form in a tidy Wisconsin home basement gym with a bench and rubber mats"
          caption="A basement gym works as well as any other, if the load is progressive and the technique is right."
        />
        <H3>Weight, when it applies</H3>
        <P>
          For women with obesity and knee osteoarthritis, there is now good randomized evidence that
          weight loss with an approved medication reduces pain. In the 68-week STEP 9 trial
          published in the <em>New England Journal of Medicine</em> in 2024, 407 participants with
          obesity and moderate knee osteoarthritis with at least moderate pain were randomized, two
          to one, to once-weekly semaglutide at 2.4 milligrams or placebo, with counseling on diet
          and physical activity in both groups. About 82 percent of participants were women, and the
          mean age was 56. Body weight fell by 13.7 percent with semaglutide and 3.2 percent with
          placebo, and the pain score on a standard osteoarthritis scale improved by 41.7 points
          compared with 27.5 points. Gastrointestinal effects were the most common reason for
          stopping the drug, and serious adverse events were similar between groups.
          <C n={39} /> That is a trial in the population most often targeted by peptide marketing,
          and it shows that for a subgroup, an approved peptide drug with an extensive safety record
          can help. If that describes you, our guide to{" "}
          <PL slug="ozempic-not-working-michigan-wisconsin-women">GLP-1 medications</PL> and our{" "}
          <SL to="/glp-1-metabolic-support">GLP-1 and metabolic support page</SL> explain how
          evaluation and monitoring work. It is not appropriate for everyone, and it does not
          replace strengthening, but it is an example of an injectable peptide that earned its place
          through the process BPC-157 has not completed.
        </P>
        <H3>Injections that have been studied</H3>
        <P>
          The guideline's strong recommendation for intra-articular glucocorticoid injections in
          knee osteoarthritis means there is a studied injection option for knee arthritis, with
          known benefits, known short-term limits, and known risks, which a clinician can discuss
          with you.
          <C n={55} /> If you are considering any injection into a joint, ask what the evidence is
          for your specific diagnosis, what the injected product contains, who made it, and what the
          expected benefit and risks are. Those questions apply to a compounded peptide as much as
          to a steroid.
        </P>
        <H3>A realistic plan for a Michigan or Wisconsin winter</H3>
        <P>
          One practical note about season. Joint and tendon pain can feel worse in winter, when
          outdoor activity falls away, the days are short, and the gym is a drive on icy roads. An
          exercise-based plan can be done at home with little equipment, and many outpatient
          physical therapy practices offer telehealth follow-up. A common mistake is to wait for
          spring. A tendon that is not loaded loses capacity, and a woman who starts in January is
          far better positioned in April than one who starts after the first flare. If you can only
          do one thing, find a physical therapist who works with midlife women and ask for a
          progressive loading plan.
        </P>
        <Callout title="A fair summary for joints and tendons">
          <p>
            For common midlife joint and tendon problems, the treatments with randomized trial
            evidence are progressive exercise, weight management where it applies, appropriate
            medications and injections chosen for the specific diagnosis, and treatment of sleep and
            menopausal symptoms. None of them is exciting. All of them have been tested in people
            like you. BPC-157 has been tested in about thirty people, in studies without control
            groups.
          </p>
        </Callout>
      </section>

      {/* Section 18 */}
      <section id="gut-healing-claims">
        <H2>Gut Healing Claims, Ulcerative Colitis, and Where the Peptide Started</H2>
        <P>
          BPC-157 began as a gut peptide, and some clinics still lead with it as a "gut healer."
          That origin makes it worth a short, separate section, because the only indication that a
          federal advisory committee actually considered in 2026 was a gut one. The committee voted
          narrowly to recommend BPC-157 for ulcerative colitis, a chronic inflammatory bowel
          disease, and FDA's own reviewers noted a lack of evidence supporting its effectiveness for
          that condition.
          <C n={5} /> The Zagreb group has described an enema formulation as having reached a phase
          II clinical test, but I could not find a published trial report, and a 2026 review
          concludes there is no completed phase II trial.
          <C n={[15, 2]} />
        </P>
        <P>
          Two practical points follow. First, ulcerative colitis is a serious medical condition that
          requires diagnosis and monitoring by a gastroenterologist, and a woman with symptoms such
          as blood in the stool, persistent diarrhea, unexplained weight loss, severe abdominal
          pain, or a fever should be evaluated, not self-treated with a vial. Effective approved
          treatments exist, and untreated inflammatory bowel disease can cause lasting harm. Second,
          the large category of everyday gut complaints, bloating, irregularity, reflux, sensitivity
          to certain foods, is a different matter, and the evidence for what helps is practical and
          unglamorous. Our guides to{" "}
          <PL slug="gut-health-hormones-women-michigan-wisconsin">gut health and hormones</PL>,{" "}
          <PL slug="leaky-gut-mucosal-barrier-test-michigan-wisconsin-women">
            intestinal permeability testing
          </PL>
          , and{" "}
          <PL slug="food-sensitivity-testing-mrt-michigan-wisconsin-women">
            food sensitivity testing
          </PL>{" "}
          are written in the same evidence-graded spirit as this one and explain which tests and
          treatments hold up and which do not. A woman whose "gut healing" plan depends on an
          injectable peptide that has never completed a trial for any gut condition has, I think,
          been poorly served.
        </P>
      </section>

      {/* Section 19 */}
      <section id="sleep-mood-skin-libido-energy-and-weight-claims">
        <H2>Sleep, Mood, Skin, Libido, Energy, and Weight: Sorting the Claims</H2>
        <Fig
          src={influencerImg}
          alt="A woman in her late 40s holding a smartphone in a living room, the screen showing a blurred fitness-influencer video, her face partly visible with a skeptical raised eyebrow"
          caption="The claims attached to peptides are broad. The evidence behind each claim is not."
        />
        <P>
          The broader the claims for a product, the less likely any single claim has been tested. A
          compound said to improve sleep, mood, skin, libido, energy, recovery, and weight is
          claiming to act on so many systems that no trial could examine them all, and none has.
          Here is a short tour of the most common claims, what I would want to know before believing
          each, and what has actual support.
        </P>
        <H3>Sleep</H3>
        <P>
          If poor sleep is your main problem, the strongest-supported first-line treatment is not a
          drug. The American College of Physicians recommends that all adults with chronic insomnia
          receive cognitive behavioral therapy for insomnia as the initial treatment, a strong
          recommendation based on moderate-quality evidence, with medications considered through
          shared decision-making only if that approach alone is unsuccessful.
          <C n={57} /> In perimenopause and menopause, night sweats, 3 a.m. awakenings, and a racing
          mind often share causes that are treatable, which our guide to{" "}
          <PL slug="hormonal-sleep-anxiety-women-michigan-wisconsin">hormonal sleep and anxiety</PL>{" "}
          covers in detail, and sleep apnea becomes more common in midlife and is frequently missed
          in women. The peptide most often sold for sleep, DSIP, is one FDA says it lacks safety
          information about, and it was not among the six peptides the advisory committee
          recommended.
          <C n={[31, 42]} />
        </P>
        <H3>Mood, focus, and anxiety</H3>
        <P>
          Semax and selank are marketed for focus and anxiety. FDA says it lacks information about
          the safety of selank in humans and has limited safety information about semax.
          <C n={31} /> If you are experiencing new or worsening anxiety, low mood, irritability, or
          brain fog in your forties or fifties, an evaluation that considers thyroid function,
          sleep, perimenopause, and mental health is far more useful than an unproven nasal spray,
          and our guides to{" "}
          <PL slug="perimenopause-brain-fog-memory-michigan-wisconsin">perimenopausal brain fog</PL>{" "}
          and{" "}
          <PL slug="cortisol-hpa-axis-burnout-michigan-wisconsin-women">
            stress, cortisol, and burnout
          </PL>{" "}
          describe how that evaluation can go. If you are having thoughts of harming yourself, call
          or text 988, the Suicide and Crisis Lifeline, at any hour.
        </P>
        <H3>Skin and hair</H3>
        <P>
          Copper peptide GHK-Cu appears in many cosmetic products, and for topical cosmetic use it
          is a different regulatory category from the injectable versions FDA flagged for
          immunogenicity and limited human data.
          <C n={31} /> If your concern is hair thinning, the first step is finding the cause, which
          in midlife women often involves iron stores, thyroid function, hormonal shifts,
          medications, and stress, as our guide to{" "}
          <PL slug="hair-loss-women-35-to-55-michigan-wisconsin">hair loss in women 35 to 55</PL>{" "}
          explains.
        </P>
        <H3>Libido</H3>
        <P>
          Here the facts are more interesting than the marketing. An approved peptide exists,
          bremelanotide, sold as Vyleesi, for premenopausal women with acquired, generalized
          hypoactive sexual desire disorder, and its label says it is contraindicated in women with
          uncontrolled hypertension or known cardiovascular disease and not indicated in
          postmenopausal women.
          <C n={13} /> An online vial labeled PT-141 is not that product, and FDA has treated such
          vials as unapproved new drugs.
          <C n={9} /> Low desire has many contributors, including relationship factors, medications,
          mood, sleep, pain with intimacy, and hormonal changes, and a thoughtful evaluation will
          consider all of them. As we explain in our guide to{" "}
          <PL slug="bioidentical-hormone-therapy-guide-michigan-wisconsin">
            bioidentical hormone therapy
          </PL>
          , there is no FDA-approved testosterone product for women in the United States, so any
          testosterone prescribed to a woman is used off-label and should be monitored carefully.
        </P>
        <H3>Energy and "mitochondrial health"</H3>
        <P>
          MOTS-c and SS-31 are sold with the promise of cellular energy and longevity. For MOTS-c,
          FDA says it has not identified any human exposure data in drug products by any route.
          <C n={31} /> Persistent fatigue in midlife women deserves a real workup, and the usual
          culprits, iron stores, vitamin B12 and vitamin D, thyroid function, blood sugar
          regulation, sleep disorders, and mood, are testable. Our{" "}
          <SL to="/services">Root Cause Lab Panel</SL> includes nutrient markers, a full thyroid
          panel, blood sugar markers including fasting insulin, liver markers, and inflammation
          markers, and our guides to{" "}
          <PL slug="normal-tsh-hypothyroid-symptoms-michigan-wisconsin">thyroid testing</PL> and{" "}
          <PL slug="the-ultimate-guide-to-hormones-and-weight-resistance-over-40">
            hormones and weight resistance over forty
          </PL>{" "}
          describe how those results are interpreted.
        </P>
        <H3>Weight</H3>
        <P>
          Several peptides are marketed for fat loss, including AOD-9604, tesamorelin, and a stream
          of GLP-1 look-alikes. The tools with proven effect on weight are the approved GLP-1
          medications, whose benefits and limits I discussed in our guides to{" "}
          <PL slug="ozempic-not-working-michigan-wisconsin-women">
            why weight loss stalls on Ozempic
          </PL>{" "}
          and <PL slug="menopause-weight-gain-michigan-wisconsin">menopause weight gain</PL>,
          together with nutrition, strength training, and sleep. Tesamorelin is approved only for
          HIV-related abdominal fat and is explicitly not for weight loss.
          <C n={14} /> FDA has identified serious adverse events that may be associated with
          AOD-9604, though causality is unclear.
          <C n={31} /> And retatrutide, which women may see advertised, is not approved, and FDA has
          cited multiple sellers for offering it.
          <C n={[46, 34]} />
        </P>
      </section>

      {/* Section 19b */}
      <section id="peptides-hormone-therapy-and-approved-options">
        <H2>Peptides, Hormone Therapy, and the Approved Options for Midlife Symptoms</H2>
        <P>
          Women often blur three different things in their minds: the peptides discussed in this
          guide, bioidentical hormones, and conventional hormone therapy. They are not the same, and
          the differences matter for how you evaluate each one. I want to separate them, because if
          your symptoms are driven by the menopausal transition, the best-supported option may be a
          treatment you have been told to avoid.
        </P>
        <H3>What hormone therapy is, and what it has been shown to do</H3>
        <P>
          Menopausal hormone therapy replaces estrogen, usually with a progestogen if you have a
          uterus. FDA states that it has approved multiple hormone therapies for moderate-to-severe
          hot flashes, for vaginal dryness and discomfort, and for preventing bone loss, and that
          randomized studies show women who start hormone therapy within ten years of the onset of
          menopause, generally before age 60, have a reduction in all-cause mortality and fractures.
          <C n={20} /> In February 2026 the agency approved labeling changes for six products that
          removed the risk statements for cardiovascular disease, breast cancer, and probable
          dementia from the boxed warning.
          <C n={20} /> I recognize that this area is contested. For individual decisions, what
          matters is that a woman's age, time since menopause, personal and family history, and
          symptoms all enter the decision, and that the decision belongs in a conversation with a
          clinician who knows her. Our guides to{" "}
          <PL slug="bioidentical-hormone-therapy-guide-michigan-wisconsin">
            bioidentical hormone therapy
          </PL>{" "}
          and{" "}
          <PL slug="menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin">
            menopause after fifty
          </PL>{" "}
          cover the evidence and the cautions, and our{" "}
          <SL to="/hormone-therapy">hormone therapy page</SL> explains how we approach evaluation.
        </P>
        <H3>Why this belongs in a guide about peptides</H3>
        <P>
          It belongs here for two reasons. The first is that several of the symptoms for which
          peptides are sold, including sleep disruption, joint aches, low mood, and low energy, can
          be part of the menopausal transition, and for some women treating the transition treats
          those symptoms. As the 2010 review of menopausal arthralgia noted, hormone replacement
          therapy has been shown to have some benefit for joint pain around menopause and can be
          considered in women with distressing hot flashes, although the benefit is modest and it is
          not a treatment for arthritis itself.
          <C n={18} /> The second is that the underuse of a treatment with decades of data is part
          of what creates the vacuum into which unproven alternatives are sold. FDA's own statement
          notes that while about 41 million U.S. women were ages 45 to 64 in 2020, only about 2
          million women ages 46 to 65 received a hormone therapy prescription.
          <C n={20} /> Many women are not being offered an informed discussion of options that have
          been studied.
        </P>
        <H3>Hormone therapy is not for everyone, and it is not for everything</H3>
        <P>
          None of this means hormone therapy is right for you. There are women for whom it is not
          appropriate, and the contraindications typically include certain cancers, a history of
          blood clots, active liver disease, and unexplained vaginal bleeding, along with many women
          for whom the balance of benefit and risk is less clear. Non-hormonal prescription options
          exist for hot flashes, which our guide to{" "}
          <PL slug="hot-flashes-night-sweats-women-michigan-wisconsin">
            hot flashes and night sweats
          </PL>{" "}
          compares, along with behavioral and lifestyle approaches. The common thread is that each
          of these has been tested in people, has a label that describes what it is for and what its
          risks are, and is dispensed through a pharmacy that is accountable for it. That is the
          standard I would hold any treatment to, including any peptide.
        </P>
        <P>
          I would also draw a distinction between peptides and the compounded or "bioidentical"
          hormone products that some clinics sell. They are different categories with different
          questions, and our hormone therapy guide takes up the compounding issues in detail. The
          same verification routine in this article, checking the prescriber, the pharmacy, and the
          product, applies to both. If a clinic is offering you both, one may be a reasonable
          decision made with a careful evaluation and the other an experiment, and you are entitled
          to ask which is which.
        </P>
      </section>

      {/* Section 20 */}
      <section id="athletes-and-active-women">
        <H2>If You Compete: Athletes, Masters Competitors, and Active Women</H2>
        <Fig
          src={runnerImg}
          alt="A woman in her early 50s jogging along a lakefront path beside Lake Michigan at dawn in Milwaukee, Wisconsin, with the city skyline faint in the distance and her breath visible in the cold air"
          caption="Active women in both states race, ride, ski, and lift well into their sixties. Anti-doping rules apply to them too."
        />
        <P>
          Michigan and Wisconsin have no shortage of women who race, swim, row, ski, lift, and cycle
          competitively into their fifties and sixties, and masters sport is one place where the
          question of peptides comes up often. If you compete in an event that is governed by an
          anti-doping program, your decision involves another layer. The U.S. Anti-Doping Agency
          states that BPC-157 is prohibited at all times under the World Anti-Doping Agency's
          category S0, non-approved substances, which covers pharmacological substances that are not
          addressed elsewhere on the list and are not approved by a government health authority for
          human therapeutic use, and says it is unlikely that a therapeutic use exemption would be
          granted.
          <C n={58} /> One 2025 review described the status differently, stating that BPC-157 was
          temporarily banned in 2022 and is not currently listed as banned, which I mention because
          inconsistencies like this are common when a list changes.
          <C n={59} /> I could not retrieve the current list text directly, so I would not rely on
          any article, including this one, for a competition decision. Check with your sport's
          governing body and with USADA before you use any peptide, and remember that the
          anti-doping responsibility rests with the athlete.
        </P>
        <P>
          A 2026 review of peptides in sports medicine also makes a point that non-competitive
          athletes should consider. It describes a "gray market" of unapproved compounds operating
          largely outside regulatory oversight, observes that rigorous human safety data for many of
          them are scarce, notes the potential for serious harm, and highlights how much of the
          apparent benefit may reflect placebo effects amplified by social media.
          <C n={30} /> A second, 2026 review specifically for orthopedic clinicians recommends that
          they ask patients directly about peptide use, distinguish preclinical plausibility from
          clinical validation, address product quality, and counsel athletes about anti-doping
          rules.
          <C n={29} /> If your orthopedist or physical therapist asks you about peptides, that is
          the reason, and the question is not a judgment.
        </P>
      </section>

      {/* Section 21 */}
      <section id="who-should-be-especially-cautious">
        <H2>Who Should Be Especially Cautious</H2>
        <P>
          Everything I have said so far applies to every woman. But some situations raise the
          stakes, and in those situations the right answer to "should I try this?" is more clearly
          no, or at least not yet. None of what follows is based on proven harm in these groups. It
          is based on the fact that nobody knows, and that when you do not know, the cost of being
          wrong rises with how vulnerable the person is.
        </P>
        <H3>Pregnancy, breastfeeding, and trying to conceive</H3>
        <P>
          There is no human safety evidence for BPC-157 or for most of the other peptides in this
          guide in pregnancy, in breastfeeding, or in women attempting to conceive. FDA states, for
          most of these substances, that it lacks sufficient information to know whether they would
          cause harm in humans.
          <C n={31} /> If there is any chance you might be pregnant, this is not the moment for an
          unstudied injectable. Women in their late thirties and forties who believe they are in
          perimenopause can still become pregnant, which is why contraception conversations remain
          relevant during the transition, and why I mention it here.
        </P>
        <H3>A personal or strong family history of cancer, or an unresolved abnormal finding</H3>
        <P>
          The theoretical concern about promoting new blood vessel growth is the reason this group
          deserves the most caution. As Cleveland Clinic's physician review frames it, it is a
          theoretical concern and more research is needed to rule the possibility in or out.
          <C n={32} /> Women who have had a cancer, who are in active treatment, who are being
          followed for a suspicious mass, nodule, or abnormal imaging, or who have a strong family
          history, should not experiment on their own, and should talk to their oncology or primary
          care team before considering any compound that is believed to stimulate angiogenesis. The
          consequences of being wrong are asymmetric. A shoulder will usually recover with time and
          rehabilitation. A cancer that is stimulated cannot always be taken back.
        </P>
        <H3>Liver, kidney, heart, and immune conditions</H3>
        <P>
          The 2025 systematic review reports that BPC-157 is metabolized in the liver and cleared by
          the kidneys,
          <C n={16} /> and no one has studied how liver disease, kidney disease, or reduced kidney
          function change how it behaves. Similarly, nothing is known about its effect in people
          with heart disease, uncontrolled blood pressure, autoimmune disease, or conditions or
          medications that suppress the immune system, who face a higher risk from any
          injection-site infection. If you manage a chronic illness, your treating clinician needs
          to be part of the decision.
        </P>
        <H3>Blood thinners, upcoming surgery, and procedures</H3>
        <P>
          Any injection carries a bleeding and bruising risk for a person taking an anticoagulant,
          and a person who has an operation or procedure planned should tell the surgical team about
          every substance she has used, including peptides. A 2026 review of orthopedic practice
          recommends that orthopedic clinicians ask patients directly about peptide use,
          <C n={29} /> and Cleveland Clinic's review notes that telling your provider allows them to
          account for it when interpreting test results and to pass along complete information in a
          medical emergency.
          <C n={32} />
        </P>
        <H3>A history of disordered eating, or a history of mood or substance use problems</H3>
        <P>
          For weight-related peptides, and for any product marketed as an "optimization" tool, a
          history of disordered eating, body image distress, or compulsive pursuit of enhancement is
          a reason for particular care and for involving a clinician who knows the history. The same
          is true of any product sold with intense social pressure and urgency.
        </P>
      </section>

      {/* Section 22 */}
      <section id="decoding-the-marketing">
        <H2>Decoding the Marketing: Claims, What They Usually Mean, and What to Ask</H2>
        <P>
          Part of why women are vulnerable to misleading peptide marketing is that the claims are
          phrased in a way that sounds regulatory without being so. I find it helpful to translate.
          The table below lists phrases you will see on websites, in clinic brochures, and in social
          media posts, along with how I read them and the question I would ask.
        </P>
        <Table
          head={["What you will hear", "How I read it", "What I would ask"]}
          rows={[
            [
              '"The FDA just legalized peptides."',
              "Likely a garbled description of the October 2026 HHS notice, which is an enforcement statement about six peptides under listed conditions. It does not approve anything and it does not cover most of what is sold.",
              "Which peptide, which form, which pharmacy, and which condition of the HHS notice does it meet?",
            ],
            [
              '"Clinically proven."',
              "FDA has treated this phrase as implying approval in advertising for compounded drugs. For BPC-157, the human studies are three small uncontrolled reports.",
              "Which trial, how many participants, was there a control group, and where was it published?",
            ],
            [
              '"Pharmaceutical grade" or "made in a GMP facility."',
              "A claim. It is not a license, and it is not a regulatory finding. FDA has objected to compounding advertising that implies review or approval that did not occur.",
              "Who made the active ingredient, is that site FDA-registered, and does the certificate of analysis tie to my lot?",
            ],
            [
              '"Third-party tested."',
              "No legal definition. Could mean one test of one batch by an unnamed lab, months ago.",
              "Which lab, what was tested, which lot, and can I see the report?",
            ],
            [
              '"FDA-registered pharmacy."',
              "FDA says only outsourcing facilities register, 503A pharmacies are not required to, and registration is not approval.",
              "Is it a 503A pharmacy or a 503B outsourcing facility, and is it licensed in my state?",
            ],
            [
              '"Natural" or "body-protective" peptide.',
              "BPC-157 is a synthetic peptide derived from a stomach protein fragment. Natural origin does not predict safety.",
              "What has been shown in humans, not in the name?",
            ],
            [
              '"No known side effects."',
              "Means no one has looked carefully. FDA says it lacks information to know whether BPC-157 would cause harm.",
              "What systematic safety monitoring has been done, in how many people, for how long?",
            ],
            [
              '"Used by professional athletes."',
              "BPC-157 is prohibited in sport under USADA's reading of the S0 category. Athletes using a banned substance is not an endorsement.",
              "Is this product permitted in my sport, and who confirmed that?",
            ],
            [
              '"Thirty years of research."',
              "True that research spans three decades, but most comes from one group and none has produced a completed phase II trial or an approved product.",
              "What independent human trials exist?",
            ],
            [
              '"Doctor-formulated" or "doctor-supervised."',
              "May describe a form and a checkout button. A real evaluation is a conversation and a plan.",
              "Will I speak with the prescriber, and who is monitoring me?",
            ],
            [
              '"Limited spots," "sale ends tonight," "subscribe and save."',
              "Pressure tactics. A medical decision does not have a deadline.",
              "Can I have a week to think and to talk to my own clinician?",
            ],
          ]}
        />
        <P>
          The regulatory points in that table come from sources cited earlier: the HHS notice and
          its conditions,
          <C n={[6, 42]} /> FDA's objections to claims such as "clinically proven" and
          "FDA-registered,"
          <C n={46} /> FDA's statement that it lacks information to know whether BPC-157 would cause
          harm,
          <C n={31} /> USADA's position on BPC-157 in sport,
          <C n={58} /> and the research history summarized in the human and animal evidence
          sections.
          <C n={[4, 1, 2]} />
        </P>
        <P>
          You may notice that I am not suggesting every clinic that uses such phrases is dishonest.
          Some are sincere, and some are simply repeating what their supplier tells them. But the
          phrases above are the vocabulary of marketing, not of evidence, and the questions in the
          right-hand column convert marketing into something you can check. Pay attention to how a
          business reacts to the questions. A clinic that is proud of its product will welcome them.
        </P>
      </section>

      {/* Section 23 */}
      <section id="if-you-already-use-a-peptide">
        <H2>If You Are Already Using a Peptide: Harm Reduction Without Judgment</H2>
        <Fig
          src={notebookImg}
          alt="Overhead view of a wooden kitchen table with an open blank notebook and pen, a mug of tea, reading glasses and a weekly pill organizer in warm morning light"
          caption="Keeping a simple written record is one of the most protective things you can do."
        />
        <P>
          Some of the women reading this are already using BPC-157 or another peptide. Some began
          months ago, and some are reading this with an unopened vial in the refrigerator. If that
          is you, I want to say clearly that you are not in trouble, you are not a fool, and you do
          not need to defend yourself to me. People weigh risk differently, and many of the women
          who use these products are thoughtful, informed, and desperate for relief. My job is not
          to shame you. It is to help you do whatever you decide to do with the lowest avoidable
          risk. I will be explicit that this is harm reduction and is not an endorsement, and I will
          not provide dosing or sourcing instructions.
        </P>
        <H3>Tell your clinician, and bring the vial</H3>
        <P>
          The single most protective step is to make sure at least one licensed clinician who knows
          your full history is aware of what you are using. Not so that they can lecture you, but so
          that they can account for it when they interpret your symptoms and tests, check for
          interactions with your other medications, and respond appropriately if something happens.
          Cleveland Clinic's review makes this point plainly, noting that a provider can monitor for
          possible complications and pass along complete information in an emergency.
          <C n={32} /> Bring the vial or a photo of the label, the name of the pharmacy or seller,
          the lot number, and the date you began. If your clinician reacts badly, find another one.
          Both Michigan and Wisconsin have clinicians who will respond with curiosity.
        </P>
        <H3>Do not mix and do not stack</H3>
        <P>
          Keep it simple. A single product, from a licensed pharmacy, with a single prescriber who
          knows about it. Avoid blends and stacks, which multiply the uncertainty about what is in
          the vial and about what is causing any effect. The HHS enforcement notice itself allows
          only a single active ingredient, which is some indication of how regulators view stacks.
          <C n={42} /> Avoid adding new supplements, hormones, or other injectables at the same
          time, so that if something goes wrong, someone can work out what.
        </P>
        <H3>Never share, never reuse</H3>
        <P>
          Cleveland Clinic's physician emphasizes that anyone who injects anything needs
          professional guidance on how to do it safely and must never share or re-use needles.
          <C n={32} /> Follow the specific storage, handling, and administration instructions
          provided by the dispensing pharmacy and your prescriber, and do not improvise. Do not use
          a product that looks cloudy, discolored, or contains particles, that has a damaged seal,
          or that has been stored differently from the instructions.
        </P>
        <H3>Know the warning signs, and act on them</H3>
        <UL>
          <li>
            <strong>Call 911 or go to the emergency department</strong> for trouble breathing,
            swelling of the face, lips, or throat, hives with dizziness, chest pain, a racing
            heartbeat with faintness, severe headache, confusion, or fever with chills and a feeling
            of being seriously ill.
          </li>
          <li>
            <strong>Call your clinician the same day</strong> for redness, warmth, swelling, pain,
            or drainage at an injection site, particularly if it is spreading or lasts more than a
            day or two, for a new rash, for nausea or vomiting that does not settle, or for any
            symptom that appeared after you started.
          </li>
          <li>
            <strong>Stop and call</strong> before you take another dose if you notice anything
            unexpected, and tell your prescriber and the dispensing pharmacy.
          </li>
          <li>
            <strong>Report problems to FDA's MedWatch program</strong> so that regulators have the
            information they need. The HHS notice itself makes serious adverse event reporting a
            condition of the policy.
            <C n={[47, 6]} />
          </li>
          <li>
            <strong>Call 1-800-222-1222</strong> for poison help if you or someone else may have
            taken too much or has an unexpected reaction.
            <C n={50} />
          </li>
        </UL>
        <H3>Set a stopping point and an honest review</H3>
        <P>
          Decide ahead of time what you are hoping to see and by when, write it down, and review it
          honestly. If your goal is that your shoulder will reach overhead without pain, a month or
          two of change in exactly that function, while you are also doing rehabilitation, is a
          reasonable checkpoint. If you cannot say what success would look like, you will not be
          able to tell whether the product is helping. And because most musculoskeletal pain
          improves over time, ask yourself whether the change you notice would have happened without
          it. The single best way to separate the peptide from everything else is not to change
          anything else at the same time, which is difficult but worth trying.
        </P>
        <H3>Do not let it replace the basics</H3>
        <P>
          The women I worry about are not the ones who use a peptide and also strengthen their
          shoulders, sleep better, and get a proper evaluation. They are the ones for whom the
          peptide becomes the whole plan, because it is easier to inject something than to rebuild a
          tendon, or because a bad night's sleep is easier to blame on a hormone than on a bedroom,
          a schedule, and a worry. Whatever else you do, keep doing the work that has the evidence
          behind it.
        </P>
      </section>

      {/* Section 24 */}
      <section id="what-a-responsible-clinician-does">
        <H2>What a Responsible Clinician Does, and What We Do at Novaleo</H2>
        <Fig
          src={bloodImg}
          alt="A phlebotomist in scrubs drawing blood from the arm of a woman in her late 40s in a clean, friendly outpatient laboratory with collection tubes visible"
          caption="Baseline labs answer questions about iron, thyroid, blood sugar, and inflammation that a peptide cannot."
        />
        <P>
          I have tried in this guide to describe what good care looks like around a question like
          this one, and I think it is fair for you to ask what we do ourselves. Here is the honest
          answer, written with the understanding that a statement about our own practice is the kind
          of claim you should be able to check.
        </P>
        <P>
          The services we offer are listed on our <SL to="/services">Services page</SL>: a free Root
          Cause Assessment Call, a 60-minute Root Cause Intake, a Root Cause Lab Panel, The Root
          Cause Restoration Program, and follow-up visits. None of those services involves peptide
          injections. We provide care by telehealth to women in Michigan and Wisconsin, and I am a
          board-certified nurse practitioner who is certified in medical weight management, as
          described on our <SL to="/about">About page</SL>. I would encourage you to check our
          credentials the way I am asking you to check everyone else's, using your state's license
          lookup tools described earlier.
        </P>
        <P>
          What we do offer is an evaluation that looks for causes. When a woman comes to us with
          joint pain, poor sleep, fatigue, or weight that will not move, we begin with a
          conversation and a structured history, and we look at what the evidence says to check. Our
          Root Cause Lab Panel measures nutrients, including vitamin D, vitamin B12, ferritin, zinc,
          and red blood cell magnesium, a full thyroid panel with free T3, free T4, and thyroid
          antibodies, a lipid panel with lipoprotein(a), blood sugar markers including fasting
          glucose, hemoglobin A1c, and fasting insulin, liver markers, and inflammation markers
          including hs-CRP and homocysteine. We interpret the results alongside your symptoms and
          history and build a plan that, in most cases, relies on nutrition, strength, sleep, stress
          physiology, and, when appropriate and after individual evaluation, approved medications
          such as hormone therapy or GLP-1 medications. Our pages on{" "}
          <SL to="/hormone-therapy">hormone therapy</SL>, <SL to="/thyroid-care">thyroid care</SL>,{" "}
          <SL to="/perimenopause-menopause-care">perimenopause and menopause care</SL>,{" "}
          <SL to="/pcos-care">PCOS care</SL>, and{" "}
          <SL to="/glp-1-metabolic-support">GLP-1 and metabolic support</SL> describe those areas,
          and our <SL to="/approach">approach page</SL> walks through how the process works.
        </P>
        <P>
          I also want to be honest about the limits of what we do. We are not orthopedic surgeons,
          and a mechanical shoulder problem often needs a physical therapist or an orthopedic
          evaluation that we will refer you for. We are not gastroenterologists, and bleeding or
          persistent bowel changes need that specialty. Our guide{" "}
          <PL slug="functional-medicine-legit-evidence-women-michigan-wisconsin">
            "Is Functional Medicine Legit?"
          </PL>{" "}
          sets out the standards by which any practice, ours included, can be judged, including
          questions to ask, green flags, and red flags, and it grades supplements and specialty
          tests with the same skepticism I am trying to apply to peptides here.
        </P>
        <P>
          If you are using a peptide now, or thinking about it, and you would like to talk it
          through with a clinician who will not scold you and will not sell you anything, the free
          assessment call exists for that. You can also simply book it to ask a question. I would
          rather you had an honest conversation than a lonely evening with a search bar.
        </P>
        <Cta
          heading="Want a second opinion before you spend a dollar?"
          body="A free, no-pressure conversation with Kathryn Long, NP-C: bring your questions about a peptide you are considering or already using, the product label, and your symptoms. We will help you sort what has evidence from what does not."
        />
      </section>

      {/* Section 25 */}
      <section id="four-illustrative-scenarios">
        <H2>Four Illustrative Scenarios</H2>
        <Callout title="About these scenarios">
          <p>
            The four women below are composites. They are not real patients, and any resemblance to
            a particular person is coincidental. I wrote them to show how the reasoning in this
            guide applies to ordinary situations, not to report outcomes.
          </p>
        </Callout>
        <H3>Marquette: the retired teacher with the stubborn shoulder</H3>
        <P>
          She is fifty-eight, she taught middle school for thirty years, and she spends the winter
          months in a house near Lake Superior where the heating bill is high and the daylight is
          short. Her right shoulder has hurt for most of a year. A friend in her book group swears
          by BPC-157, and a clinic two hours away offers a consultation by video. What does the
          reasoning in this guide suggest? She should start where the evidence is. The first step is
          to find out what the shoulder problem is, and a physical therapist or sports medicine
          clinician can usually tell within a visit or two. If it is tendinopathy, the
          best-supported treatment is a progressive loading program, and a trial in gluteal
          tendinopathy, in a group that was mostly women with an average age of about 55, found that
          education and exercise outperformed an injection over a year.
          <C n={38} /> If it is something else, she needs to know. If she is still interested in a
          peptide after that, she should ask the video clinic the ten questions listed earlier,
          verify the prescriber and the pharmacy through Michigan's lookup tools, and not let a sale
          end date dictate a medical decision.
        </P>
        <H3>Green Bay: the nurse with the aching knee</H3>
        <P>
          She is forty-nine, she works rotating shifts, and she has carried extra weight for years.
          Her knee hurts going downstairs and at the end of a long shift. Her clinician has
          diagnosed osteoarthritis. A coworker has told her she should "get on peptides." The
          reasoning here points toward an approach that combines strengthening and, if appropriate,
          weight management, since guidelines make strong recommendations for exercise and for
          weight loss in knee osteoarthritis with excess weight,
          <C n={55} /> and a large randomized trial in people with obesity and knee osteoarthritis
          found that an approved GLP-1 medication improved weight and pain.
          <C n={39} /> That is a conversation to have with a clinician about whether such a
          medication is appropriate for her. It does not involve an unapproved peptide, and it is an
          example of a peptide-class medicine that went through the proper process.
        </P>
        <H3>Madison: the masters cyclist with a nagging hamstring</H3>
        <P>
          She is fifty-three, she races regionally, and she has had a hamstring tendon problem since
          the fall. A teammate recommends BPC-157 and TB-500. Her situation adds a layer the others
          do not have. If she races in a program with anti-doping testing, USADA states that BPC-157
          is prohibited at all times in the S0 category and that a therapeutic use exemption is
          unlikely.
          <C n={58} /> She should confirm with her governing body before she considers anything.
          Medically, tendon problems in general respond best to structured, progressively loaded
          exercise, and a 2023 meta-analysis of resistance exercise for tendinopathy found that the
          loading dose matters, although it did not study hamstring tendons specifically.
          <C n={56} /> A sports physical therapist is the right first call, and the peptide is, at
          best, a distraction and, at worst, a disqualification.
        </P>
        <H3>Vilas County: the woman who has already ordered vials</H3>
        <P>
          She is fifty-five and lives an hour and a half from the nearest orthopedic practice. After
          months of back pain and a long winter, she ordered BPC-157 and a "peptide kit" from a
          website, and the package has arrived but she has not opened it. She reads this guide and
          wonders what to do. The honest answer is that she is not in trouble and has time. The
          first step is to call her primary care clinician or a pharmacist, and tell them what she
          has. The seller's own materials suggest it is a "research use only" product, and FDA has
          said in writing that such products are intended as drugs for human use when sold with
          diluent and instructions for injection.
          <C n={9} /> A clinician can help her decide what to do with it, and, importantly, can help
          her with the back pain that started this. If she has already used some, the harm reduction
          steps above, particularly telling her clinician, watching for warning signs, and not
          stacking, apply. And if she notices any of the warning signs, she should call and not
          wait.
        </P>
      </section>

      {/* Section 26 */}
      <section id="cost-and-value">
        <H2>Cost, Value, and the Cash-Pay Reality</H2>
        <P>
          I have deliberately not put prices in this guide, because they vary widely by seller,
          change often, and are the least reliable part of any claim. But the financial structure of
          the peptide market deserves a few observations, because money shapes advice more than most
          of us like to admit.
        </P>
        <UL>
          <li>
            <strong>It is usually cash pay.</strong> Unapproved peptides are typically paid for out
            of pocket, which means no insurer's review of whether the therapy is reasonable, and no
            explanation of benefits to compare against. We discuss how to evaluate cash-pay health
            spending in our guide to{" "}
            <PL slug="functional-medicine-legit-evidence-women-michigan-wisconsin">
              functional medicine
            </PL>{" "}
            and on our <SL to="/functional-medicine-cost">functional medicine cost page</SL>, and
            the same discipline applies here.
          </li>
          <li>
            <strong>The product is rarely the whole bill.</strong> Consultations, labs, supplies,
            memberships, and "optimization" bundles add up, and subscription pricing can continue
            after you have stopped seeing any benefit.
          </li>
          <li>
            <strong>The business model rewards recommending more.</strong> If a clinic earns more
            when you buy a bundle, it has a financial interest in recommending one. That is not
            necessarily dishonest, but it is a conflict of interest, and the right response is to
            ask about it, as I suggested in the question list.
          </li>
          <li>
            <strong>Opportunity cost matters.</strong> Money and attention spent on a peptide are
            money and attention not spent on a physical therapist, a trainer who understands
            midlife, a sleep evaluation, or a proper workup. The thing that is least expensive and
            most likely to help is almost never the thing being sold.
          </li>
        </UL>
        <P>
          None of that is an argument that evidence-based care is always cheap, or that every
          cash-pay practice is exploitative. It is an argument that the price of a thing and its
          value are different questions, and that a product with strong marketing and little
          evidence is a particularly easy place to overspend.
        </P>
      </section>

      {/* Section 27 */}
      <section id="a-30-day-plan-before-you-spend-a-dollar">
        <H2>A 30-Day Plan Before You Spend a Dollar</H2>
        <Fig
          src={walkingImg}
          alt="A group of five women in their 40s to 60s walking together on a wooded path in a Michigan state park in autumn, chatting and laughing among golden leaves"
          caption="Movement, sleep, and company are not glamorous, and they are among the best-supported treatments we have."
        />
        <P>
          If you are on the fence, I suggest giving yourself thirty days to try the approach that
          has the most evidence, and to do it while you gather information. At the end of thirty
          days you will either be better, in which case you have saved yourself money and risk, or
          you will have a much clearer picture of what you need, which will make any later decision
          more informed.
        </P>
        <H3>Week one: define the problem</H3>
        <UL>
          <li>
            Write down exactly what you are trying to treat, when it started, what makes it better
            or worse, and how it affects your daily life, on a scale you can repeat.
          </li>
          <li>
            Book an evaluation for the specific symptom, with a primary care clinician, a physical
            therapist, or a clinician who focuses on midlife women. If the problem is a joint, ask
            about imaging only if the clinician thinks it will change management.
          </li>
          <li>
            Bring a complete list of your medications and supplements, and say honestly whether you
            have used any peptide.
          </li>
          <li>Rule out the red flags listed earlier. If any applies, see a clinician promptly.</li>
        </UL>
        <H3>Week two: start the best-supported care</H3>
        <UL>
          <li>
            For joints and tendons, begin a progressive loading plan with a physical therapist or a
            qualified trainer, rather than resting the area.
          </li>
          <li>
            For sleep, start with cognitive behavioral therapy for insomnia, which has a strong
            guideline recommendation, and look at a sleep apnea screen if you snore, wake
            unrefreshed, or have high blood pressure.
            <C n={57} />
          </li>
          <li>
            If hot flashes, night sweats, or other menopausal symptoms are part of the picture, have
            an informed conversation about approved treatments, including hormone therapy where
            appropriate.
            <C n={20} />
          </li>
          <li>
            Eat enough protein, keep your regular meals, and avoid dramatic dieting while your body
            is repairing.
          </li>
        </UL>
        <H3>Week three: gather information on any product you are still considering</H3>
        <UL>
          <li>
            Run the verification routine: the prescriber's license, the pharmacy's license, the
            label, the evidence for your use.
          </li>
          <li>Ask the ten questions. Write down the answers.</li>
          <li>Talk to your primary care clinician and a pharmacist about what you learned.</li>
          <li>
            Notice how you feel about the answers. If you feel pressured, that is information.
          </li>
        </UL>
        <H3>Week four: review honestly</H3>
        <UL>
          <li>
            Compare your symptoms to the notes you took in week one. Is the thing you wanted to
            change changing?
          </li>
          <li>
            Decide whether you still want to pursue the peptide, and if so, whether you can do so
            through a licensed prescriber and pharmacy with a clear monitoring plan.
          </li>
          <li>If you do, keep everything else constant, set a stopping point, and keep records.</li>
          <li>
            If you do not, you have lost nothing and kept your money, and you are already doing the
            things most likely to help.
          </li>
        </UL>
      </section>

      {/* Section 28 */}
      <section id="myths-on-both-sides">
        <H2>Myths on Both Sides</H2>
        <P>
          A discussion like this one tends to produce two camps, each with its own set of
          comfortable myths. The most useful thing I can do for a woman in the middle is to take
          both sets apart. If a claim from the side you prefer turns out to be wrong, it is better
          to learn that from me than from an emergency room.
        </P>
        <H3>Myths from the enthusiasts</H3>
        <P>
          <strong>"It is natural, so it is safe."</strong> BPC-157 as sold is a synthetic peptide
          made in a laboratory, based on a sequence derived from a fragment of a stomach protein.
          <C n={2} /> The origin of a sequence does not make a drug safe. Plenty of natural
          substances are dangerous, and plenty of synthetic ones are lifesaving. Safety comes from
          testing, not from provenance.
        </P>
        <P>
          <strong>"Thirty years of research means it is proven."</strong> The literature does span
          thirty years, and it is large. But it is dominated by animal and laboratory studies,
          concentrated in one group, with three small uncontrolled human reports.
          <C n={[16, 1, 4]} /> Volume is not validation. A hypothesis can be studied for decades
          without being confirmed in the species that matters.
        </P>
        <P>
          <strong>"The FDA legalized it."</strong> What happened in October 2026 was a notice that
          HHS does not intend to take enforcement action against certain compounders of six
          peptides, if conditions are met, while rulemaking continues. The notice itself says it
          does not establish any rights and is not binding, and that compounded drugs are not
          FDA-approved.
          <C n={6} /> FDA's own staff recommended against adding these peptides to the bulks list.
          <C n={5} />
        </P>
        <P>
          <strong>"No one has ever been hurt by it."</strong> What can be said is that few adverse
          events have been reported, that FDA staff reported three reports to the advisory committee
          with unclear causality, and that authors of a large analysis of clinical notes believe
          adverse events are under-reported.
          <C n={[5, 23]} /> A drug that has not been studied for safety cannot be declared harmless
          by the absence of reports.
        </P>
        <P>
          <strong>
            "The research-use-only vials come from the same factories as the pharmacy products."
          </strong>{" "}
          I found no evidence that this is true, and FDA's reading of such products is that they are
          unapproved drugs sold with a legal disclaimer.
          <C n={9} /> Sellers do not have to disclose where their material comes from, and in test
          purchases of an injectable from similar sellers, purity and dose differed substantially
          from what was advertised.
          <C n={33} />
        </P>
        <P>
          <strong>
            "If your doctor will not prescribe it, they are just protecting the pharmaceutical
            industry."
          </strong>{" "}
          I understand why this feels plausible, because women have been dismissed and medicine has
          real conflicts of interest. But a clinician who declines to prescribe an unapproved,
          untested compound is usually doing what the orthopedic reviews recommend, which is to
          distinguish preclinical plausibility from clinical validation.
          <C n={29} /> A good clinician who declines should also offer you something, an evaluation,
          a plan, a referral. If they decline and offer nothing, that is a legitimate complaint, and
          it is separate from whether the peptide works.
        </P>
        <H3>Myths from the skeptics</H3>
        <P>
          <strong>"It is a scam."</strong> That is too strong, and it is also unfair to the
          researchers who have studied it. BPC-157 is an investigational compound with a long and
          genuine preclinical record, and there are researchers, including some outside the original
          group, who believe it deserves proper trials.
          <C n={[16, 3]} /> What is true is that some of the way it is sold is misleading, and that
          the evidence is far thinner than the claims.
        </P>
        <P>
          <strong>"It is pure placebo."</strong> No one can say that either. The animal data and the
          pilot studies could reflect a real effect, a placebo effect, or both, and we cannot
          separate them without controlled trials. A reasonable position is that it might help, that
          we do not know, and that we cannot tell from the evidence we have.
        </P>
        <P>
          <strong>"No one has studied it."</strong> This is simply wrong, and it is sometimes
          repeated even by clinicians. There are hundreds of papers.
          <C n={4} /> The problem is not that nothing has been published. It is that what has been
          published does not answer the questions a patient needs answered.
        </P>
        <P>
          <strong>"Anyone who uses it is gullible."</strong> This is the myth I like least. Women
          who consider peptides are not one type. Many are educated, careful, and have been through
          several treatments that did not work, and they are making a decision under uncertainty
          while the marketing is designed to be persuasive. If a skeptic's message is "you are a
          fool," it will push women away from the clinicians who could help them be safer.
        </P>
        <P>
          <strong>"If it is not FDA-approved, using it is a crime."</strong> The reality is more
          complicated. Compounding exists and is lawful when done by licensed compounders within the
          rules, and the HHS notice speaks to compounders, not patients. The legality of a
          particular product depends on who makes it, who dispenses it, and under what conditions. I
          am not a lawyer, and I would not try to resolve individual cases here. I would say only
          that "not approved" and "illegal to take" are different statements.
        </P>
        <P>
          <strong>"Conventional medicine already handles this well."</strong> It often does not.
          Many women with menopause-related joint pain, sleep disruption, and fatigue are dismissed
          or under-treated, as the FDA's own statement about the underuse of hormone therapy
          suggests.
          <C n={20} /> If conventional care worked perfectly for midlife women, the peptide market
          would be much smaller. The right response to that failure is better care, not unproven
          substitutes.
        </P>
      </section>

      {/* Section 29 */}
      <section id="what-research-cannot-tell-us">
        <H2>What the Research Cannot Tell Us, and What Would Change My Mind</H2>
        <P>
          Part of the discipline of evidence-based practice is saying out loud what you do not know
          and what would change your answer. In that spirit, here is my list.
        </P>
        <H3>What we do not know</H3>
        <UL>
          <li>
            Whether BPC-157 works for any human condition, in a trial with a control group, blinded
            outcome assessment, and a validated outcome measure.
          </li>
          <li>
            What dose, route, schedule, and duration are effective and safe in people, since none
            has been validated.
            <C n={2} />
          </li>
          <li>
            Whether it is safe in the short and long term, in whom, and in whom it should be
            avoided.
          </li>
          <li>
            Whether its effects on blood vessel growth help or harm in people with cancer, a history
            of cancer, or high cancer risk.
            <C n={[32, 24]} />
          </li>
          <li>
            How it behaves in women specifically, by age and menopausal status, since the few human
            studies are tiny and, as far as I can tell from the published reports, none analyzed
            results by menopausal status.
          </li>
          <li>How it interacts with common midlife medications and with hormone therapy.</li>
          <li>
            Whether the effects seen in animals depend on a pharmacologic mechanism that works in
            people when the peptide is present for only about half an hour.
            <C n={[17, 2]} />
          </li>
          <li>Whether independent research groups can reproduce the key findings.</li>
        </UL>
        <H3>What would change my mind</H3>
        <P>
          I do not want to be an unmovable skeptic, so let me say what would shift me toward a more
          favorable view. A well-designed, adequately powered, randomized, placebo-controlled,
          preregistered trial in a condition like rotator cuff tendinopathy or knee osteoarthritis,
          conducted by investigators independent of any commercial interest in the peptide, using a
          validated outcome like a standard pain and function scale, with systematic safety
          monitoring, and reporting results by sex and menopausal status. A positive result from a
          trial like that, replicated by a second independent group, would change my answer. So
          would a robust pharmacokinetic study in humans that explained the dose. And I would revise
          my view of the risk upward, quickly, if a systematic safety signal emerged, as the HHS
          notice itself acknowledges could happen.
          <C n={6} /> Conversely, a careful null trial would settle the question the other way. What
          I would not change my mind on is the importance of getting those trials done before the
          products are widely recommended.
        </P>
        <P>
          I do not know whether the policy changes of 2026 will make rigorous trials more likely or
          less likely, since a product that is already available has less reason to prove itself.
          That uncertainty is another reason to hold the question open, and another reason to follow
          the news. The U.S. regulatory position on these peptides has shifted three times since
          April, and I would not be surprised if it shifts again.
        </P>
        <H3>The limits of this guide</H3>
        <P>
          You deserve to know the limits of what I have written. I checked each factual statement
          against the source cited for it at the time of writing, but a few sources could not be
          retrieved directly. USADA's page on BPC-157 and the current text of Wisconsin Statutes
          section 450.065 are examples, and in those cases I relied on published summaries and said
          so. The count of BPC-157 papers and the share associated with two authors comes from my
          own PubMed search on December 10, 2026, which will change as records are added and depends
          on how the database indexes publication types. Some of the regulatory sources are law firm
          analyses of primary documents rather than the documents themselves, and where possible I
          cite the primary document as well. The evidence on BPC-157 is evolving, and the next study
          could change the picture. And although I have worked as a clinician for more than two
          decades, nothing in this article replaces an examination by someone who knows you.
        </P>
      </section>

      {/* Section 30 */}
      <section id="answering-your-friend-in-the-group-chat">
        <H2>How to Answer Your Friend in the Group Chat</H2>
        <P>
          I started with a woman at her kitchen counter, a phone in her hand and a friend who swears
          by a vial. Let me finish by giving her something to say. She does not need to be harsh or
          to win the argument. She wants to be a friend and a careful woman at the same time.
        </P>
        <Quote>
          "I'm so glad your shoulder is better. I looked into it because I was curious, and it's
          more complicated than I expected. It's not an approved drug, and the human studies are
          tiny, about thirty people total. The government made some announcements this fall, but
          they weren't approvals. I'd want to know the pharmacy was licensed in Michigan and who's
          checking the product before I put anything in my body. Can you tell me where yours comes
          from and who prescribed it? I'm going to try a physical therapist first, and I'll tell you
          how it goes."
        </Quote>
        <P>
          That reply is honest, warm, and specific. It does not accuse her friend of anything. It
          does not pretend to certainty. And it models the thing I most want you to take from this
          guide, which is that curiosity and caution belong together. Women in Michigan and
          Wisconsin have always been practical about health. We do not need to be afraid of new
          ideas, and we do not need to be swept away by them. We need to ask the next question.
        </P>
        <H3>What to do next</H3>
        <OL>
          <li>Decide what symptom you actually want to treat, and get it evaluated.</li>
          <li>
            Start the best-supported care while you gather information: progressive strengthening,
            sleep treatment, weight management where it applies, and a conversation about approved
            options for menopausal symptoms.
          </li>
          <li>
            If you are still interested in a peptide, use the verification routine in this guide,
            and talk to your clinician and a pharmacist before you buy anything.
          </li>
          <li>
            If you already use one, tell a clinician, keep records, watch for the warning signs, and
            report problems.
          </li>
          <li>Come back to this topic in six months, because the answer may have changed.</li>
        </OL>
      </section>

      {/* FAQ */}
      <section id="comprehensive-faq">
        <H2>Comprehensive FAQ</H2>
        <Fig
          src={nightImg}
          alt="A woman in her late 40s lying awake in a dark Michigan bedroom at night, the glow of a smartphone lighting her thoughtful face"
          caption="Most of these questions get asked late at night, alone, with a phone. They deserve better answers than a feed can give."
        />
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="text-xl md:text-2xl font-display text-primary mb-3">{f.q}</h3>
              <p className="text-lg leading-relaxed text-foreground/85">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Glossary */}
      <section id="glossary">
        <H2>Glossary</H2>
        <P>Plain-language definitions for the terms used in this guide.</P>
        <dl className="space-y-4 text-lg leading-relaxed text-foreground/85">
          {glossary.map((g) => (
            <div key={g.term}>
              <dt className="font-display text-primary">{g.term}</dt>
              <dd className="text-foreground/80">{g.def}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Closing */}
      <section id="closing-katies-note">
        <H2>A Personal Note from Katie</H2>
        <Fig
          src={beachImg}
          alt="A woman in her early 50s walking along a Lake Michigan beach at golden hour in the evening with her golden retriever, dune grass swaying and calm water behind her"
          caption="Whatever you decide, decide it slowly, with the facts in front of you and people you trust beside you."
        />
        <P>
          If you have read this far, you have read more about BPC-157 than most of the people who
          sell it, and certainly more than most of the people who post about it. I did not write it
          at this length to talk you out of anything. I wrote it because the woman at the kitchen
          counter, with the phone in her hand and the pot simmering on the stove, deserves to be
          treated as an intelligent adult who can handle a long, honest answer.
        </P>
        <P>
          I want to say something about the part that is easy to lose in a document full of
          citations and caveats. The reason peptides are so appealing to women in our stage of life
          is that something real is happening to us. Our shoulders hurt. Our sleep has changed. Our
          bodies are recovering from things more slowly than they used to, and too many of us have
          been told it is simply what happens, as though that were an answer. It is not an answer.
          It is the end of a conversation that should have continued. When a woman turns to an
          unproven injection, I do not see foolishness. I see the sign of a care system that stopped
          listening too early.
        </P>
        <P>
          What I hope you take from this guide is a way of thinking that is useful far beyond
          peptides. Ask what exactly something is. Ask who has studied it, in whom, and how well.
          Ask who is responsible for the quality of the thing that would be put in your body, and
          check. Notice how a seller responds when you ask. Start with the treatments that have
          earned their place, because they will often do more than you expect. And keep a licensed
          clinician who knows your history in the loop, whatever you decide, so that you never have
          to carry a decision like this alone.
        </P>
        <P>
          Michigan and Wisconsin women have a long habit of being practical, skeptical of hype, and
          loyal to the people who tell them the truth. Those are good instincts and they are exactly
          what this moment calls for. If you would like help sorting through a product you are
          considering or already using, or if your shoulder, your sleep, or your energy still needs
          a real answer, I would be glad to talk with you.
        </P>
        <P>
          With respect, and with a great deal of hope for your shoulder, your sleep, and your next
          decade,
        </P>
        <P>
          <strong>Katie</strong>
          <br />
          Kathryn Long, NP-C
        </P>
        <Cta
          heading="Ready for answers that fit your life?"
          body="Book a free, no-pressure assessment call with Kathryn Long, NP-C. Bring your symptoms, your questions, and any product you are considering or already using."
        />
      </section>

      {/* References */}
      <section id="references" className="border-t border-foreground/10 pt-8 mt-4 mb-8">
        <p className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-4">
          References
        </p>
        <ol className="space-y-3 text-sm text-foreground/60">
          {refs.map((r) => (
            <li key={r.n} id={`ref-${r.n}`} className="scroll-mt-24">
              <span className="font-semibold text-foreground/70">[{r.n}]</span> {r.cite}{" "}
              <em>{r.journal}</em> {r.detail}{" "}
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:underline"
              >
                {r.label ?? "View source"}
              </a>
            </li>
          ))}
        </ol>
        <p className="text-sm text-foreground/60 mt-6">
          Information reflects the sources cited as of December 10, 2026. Regulations, agency
          policies, and the research literature on peptides are changing quickly, so confirm current
          details with your clinician, with the Michigan and Wisconsin licensing boards, and with
          the original sources listed above. Some government, anti-doping, and professional society
          websites block automated access; they are linked as published and open normally in a web
          browser. Counts from literature searches reflect the database on the date stated and will
          change as records are added.
        </p>
      </section>
    </BlogLayout>
  );
}

const faqs = [
  {
    q: "Is BPC-157 safe?",
    a: "No one can currently say. BPC-157 has not completed a controlled human safety trial, and FDA has stated that it lacks sufficient information to know whether compounded drugs containing BPC-157 would cause harm when administered to humans. A 2026 systematic review found only three small human studies in total, involving 30 people, and rated the certainty of the evidence very low. The additional risks come from the products themselves, which may be mislabeled, impure, or contaminated, and from the injection route, which bypasses the body's natural defenses.",
  },
  {
    q: "Is BPC-157 FDA-approved?",
    a: "No. BPC-157 has no FDA approval for any use. In October 2026 the Department of Health and Human Services published a notice saying it does not intend to take enforcement action against certain state-licensed pharmacies, federal facilities, and licensed physicians that compound six named peptides, including BPC-157, if listed conditions are met. The notice states that it does not establish any rights, is not binding, and that compounded drugs are not FDA-approved. That is an enforcement statement, not an approval.",
  },
  {
    q: "Did the FDA legalize peptides in 2026?",
    a: "No. In July 2026 an FDA advisory committee voted 8 to 6 with one abstention to recommend BPC-157 for ulcerative colitis, and recommended six of seven peptides it reviewed, over the objection of FDA's own staff. Votes of that kind are advisory, and adding a substance to the compounding list requires formal rulemaking. In October 2026 HHS issued an enforcement discretion notice for six peptides under listed conditions. Neither action approved any peptide or found it safe or effective.",
  },
  {
    q: "What does BPC-157 stand for, and what is it?",
    a: "BPC-157 stands for Body Protection Compound 157. It is a synthetic chain of fifteen amino acids, called a pentadecapeptide, based on a sequence from a fragment of a protein found in stomach fluid. It has been studied in animals and cells since the 1990s, mostly by one research group at the University of Zagreb, for effects on healing in the gut, tendons, muscle, bone, and blood vessels.",
  },
  {
    q: "What does the research on BPC-157 in humans show?",
    a: "Very little. A 2026 systematic review of Embase, PubMed, the Cochrane Library, and ClinicalTrials.gov through June 1, 2026 found three human studies: a retrospective study of knee injections with 16 patients, a pilot study of bladder injections for interstitial cystitis in 12 women, and an intravenous safety pilot with 2 people. All reported improvement and no adverse events, but none had a control group, all were judged poor quality, and the overall certainty of the evidence was rated very low. The reviewers concluded BPC-157 should not be used clinically outside regulated trials.",
  },
  {
    q: "If the animal studies are so positive, why does that not count?",
    a: "Animal studies are an important first step, but most compounds that look promising in animals fail in human trials. A 2022 review notes that about 90 percent of clinical drug development fails. Animal injury models also differ from the chronic, degenerative conditions that midlife women have, and the doses, routes, and timing used in animals have never been validated in people. BPC-157 also has a very short half-life of under 30 minutes in animals, and how that relates to lasting healing effects has not been resolved in humans.",
  },
  {
    q: "Does BPC-157 cause cancer?",
    a: "No one knows. BPC-157 is proposed to work partly by promoting the growth of new blood vessels, and new blood vessels are also something tumors depend on, so researchers have raised a theoretical concern that it could promote cancer growth. Cleveland Clinic's physician review calls this a theoretical concern that needs more research. The research group that developed BPC-157 argues from animal and laboratory data that it modulates blood vessel growth and has anti-tumor effects. Neither claim has been tested in people. Women with a personal history of cancer, a strong family history, or an unresolved abnormal finding should not use it without discussing it with their care team.",
  },
  {
    q: "Are the vials sold online as research use only legal and safe to inject?",
    a: "FDA has stated in warning letters that products sold with research use only labels, alongside diluent and instructions for injection, are intended as drugs for human use, and that they are unapproved new drugs. There is no licensed pharmacy or clinician accountable for such products, and no one verifies identity, purity, sterility, or dose. In a test purchase study of a different injectable, semaglutide, from illegal online sellers, only half the orders arrived, and the products that did arrive differed substantially from the advertised purity and dose.",
  },
  {
    q: "What is the difference between a compounded peptide and a research use only vial?",
    a: "A compounded peptide is prepared by a state-licensed pharmacy for an individual patient on a prescription from a licensed prescriber, and the pharmacy is inspected and accountable under state law. FDA does not review compounded drugs for safety, effectiveness, or quality before they reach patients. A research use only vial is sold by a website, usually with no prescription and no licensed pharmacy, and with a disclaimer that it is not for human consumption. FDA treats those disclaimers as legally weak when other evidence shows an intended human use.",
  },
  {
    q: "What does Michigan law say about pharmacies that ship into the state?",
    a: "Under section 333.17748 of the Michigan Public Health Code, a pharmacy, manufacturer, wholesale distributor, or wholesale distributor-broker must be licensed in Michigan to do business in the state whether or not it is located in Michigan. A person that provides compounding services must be licensed as a pharmacy or manufacturer and, if a pharmacy, authorized to provide compounding services, and an outsourcing facility must be licensed as a pharmacy. You can check licenses through the Michigan Professional Licensing User System (MiPLUS).",
  },
  {
    q: "What does Wisconsin law say about out-of-state pharmacies?",
    a: "The Wisconsin Department of Safety and Professional Services lists Pharmacy (In-State) and Pharmacy (Out-of-State) as separate credentials overseen by the Pharmacy Examining Board under Wisconsin Statutes chapter 450. Published versions of section 450.065 provide that a pharmacy in another state may not ship, mail, or deliver a prescribed drug or device to persons in Wisconsin unless it is licensed by the board. Read the current statute text and use the department's credential look-up tool to check any pharmacy.",
  },
  {
    q: "How do I check whether a prescriber or pharmacy is licensed in Michigan or Wisconsin?",
    a: "In Michigan, use the Verify a License tool on the MiPLUS page of the Department of Licensing and Regulatory Affairs, and file complaints there. In Wisconsin, use the Look Up a Credential and Look up Orders and Discipline tools on the Department of Safety and Professional Services website. Confirm that the license is active, belongs to the person or business named, is the type claimed, and covers the state where you will receive care. Then call the pharmacy and speak with a pharmacist.",
  },
  {
    q: "Is the 2012 meningitis outbreak relevant to peptides?",
    a: "It is relevant to injectable compounded products in general, not to BPC-157 specifically. In 2012, contaminated methylprednisolone injections made by one Massachusetts compounding pharmacy caused 741 reported cases and 55 deaths in 20 states as of May 2013, according to the CDC. Michigan reported 261 cases including 16 deaths, the largest state burden. The lesson is that where an injectable comes from, and what oversight surrounds it, matters as much as the active ingredient.",
  },
  {
    q: "What helps joint and tendon pain in midlife women, based on evidence?",
    a: "For osteoarthritis, the 2019 American College of Rheumatology and Arthritis Foundation guideline makes strong recommendations for exercise, for weight loss in knee and hip osteoarthritis with excess weight, for self-management programs, and for certain medications and injections. For tendon problems, a 2018 randomized trial in gluteal tendinopathy, in a group that was mostly women with an average age of about 55, found that education plus exercise beat both a corticosteroid injection and wait and see at 52 weeks. Resistance exercise with progressive load is the best-supported treatment for most tendinopathies. A physical therapist can tailor it.",
  },
  {
    q: "Can menopause cause joint pain, and can hormone therapy help?",
    a: "Joint pain is common around menopause, and a 2010 review concluded that more than half of women experience arthralgia around that time. The review also noted that hormone replacement therapy has shown some benefit and can be considered in women with distressing vasomotor symptoms, and that exercise, weight loss, and treatment of poor sleep and mood should be encouraged. Hormone therapy is not a treatment for osteoarthritis itself, and the decision depends on your age, history, and risks.",
  },
  {
    q: "Is there an approved injectable peptide that helps knee arthritis?",
    a: "For women with obesity and knee osteoarthritis, a 68-week randomized trial published in 2024 found that weekly semaglutide 2.4 milligrams, an FDA-approved peptide medication for weight management, reduced body weight by 13.7 percent compared with 3.2 percent for placebo and improved knee pain scores by more than placebo, with the most common reason for stopping being gastrointestinal effects. It is not appropriate for everyone and requires medical evaluation. It illustrates that peptide drugs can earn approval when they complete the proper process.",
  },
  {
    q: "I compete in masters events. Can I use BPC-157?",
    a: "The U.S. Anti-Doping Agency states that BPC-157 is prohibited at all times in the World Anti-Doping Agency category S0, non-approved substances, and that a therapeutic use exemption is unlikely. A 2025 review described its status differently, so check the current prohibited list and confirm with your sport's governing body and USADA before using any peptide. Athletes are responsible for what they take.",
  },
  {
    q: "I am pregnant, breastfeeding, or have had cancer. Is BPC-157 an option?",
    a: "There are no human safety data for pregnancy or breastfeeding, and FDA states it lacks sufficient information to know whether BPC-157 would cause harm. Because of the theoretical concern about promoting new blood vessel growth, women with a personal or strong family history of cancer should not use it without discussing it with their oncology or primary care team. In all of these situations, the cost of being wrong is high and the benefit is unproven.",
  },
  {
    q: "I already used a peptide. What should I do now?",
    a: "You are not in trouble. Tell a licensed clinician who knows your history what you used, when, how, and from whom, and bring the label or a photo. Do not stack products, never share or reuse needles, and follow the dispensing pharmacy's instructions. Watch for warning signs: redness, warmth, or swelling at an injection site, fever, rash, trouble breathing, swelling of the face or throat, chest pain, or severe headache. Call 911 for emergencies, call your clinician for anything unexpected, report problems to FDA's MedWatch, and call poison help at 1-800-222-1222 for possible overdose or reactions.",
  },
  {
    q: "What questions should I ask a clinic that offers peptides?",
    a: "Who exactly will prescribe, and what is that person's license type and number in my state? Will I speak with them? Which pharmacy fills the prescription, and is it licensed in Michigan or Wisconsin? Is the product FDA-approved, and what exactly is the evidence for my use? Does the pharmacy meet the conditions in the HHS notice, including an FDA-registered ingredient manufacturer and a certificate of analysis tied to my lot? What are the known and unknown risks? What are the alternatives? Is this a bundle or subscription? Do you have a financial relationship with the pharmacy? Will you coordinate with my primary care clinician?",
  },
  {
    q: "Does Novaleo offer peptide injections?",
    a: "Peptide injections do not appear among the services listed on our Services page, which are a free Root Cause Assessment Call, a 60-minute Root Cause Intake, a Root Cause Lab Panel, The Root Cause Restoration Program, and follow-up visits. We offer root-cause evaluation by telehealth to women in Michigan and Wisconsin, including testing, and, where appropriate after individual evaluation, approved medications. If you are using or considering a peptide, you are welcome to book the free assessment call to talk it through.",
  },
];

const glossary = [
  {
    term: "Peptide",
    def: "A short chain of amino acids. FDA treats chains longer than 40 amino acids as proteins. The word describes size, not safety or effectiveness.",
  },
  {
    term: "BPC-157",
    def: "Body Protection Compound 157, a synthetic chain of fifteen amino acids based on a sequence from a stomach protein fragment. It is not FDA-approved.",
  },
  { term: "Pentadecapeptide", def: "A peptide made of fifteen amino acids." },
  {
    term: "Compounding",
    def: "The preparation of a medication by a licensed pharmacist or physician for an individual patient, outside the FDA approval process.",
  },
  {
    term: "503A pharmacy",
    def: "A traditional compounding pharmacy, overseen mainly by state boards of pharmacy, that prepares drugs for individual patients on prescriptions.",
  },
  {
    term: "503B outsourcing facility",
    def: "A voluntary category of compounder that must follow current good manufacturing practice, is inspected by FDA on a risk-based schedule, and must report adverse events.",
  },
  {
    term: "503A bulks list",
    def: "The list of bulk drug substances that 503A compounders may use when no USP or NF monograph exists and the substance is not a component of an FDA-approved drug.",
  },
  {
    term: "Category 2 (FDA interim policy)",
    def: "A category for nominated bulk drug substances for which FDA identified significant safety risks. BPC-157 was in this category before its nominations were withdrawn.",
  },
  {
    term: "Pharmacy Compounding Advisory Committee",
    def: "The panel that advises FDA on compounding. Its votes are recommendations and do not by themselves change the bulks list.",
  },
  {
    term: "Enforcement discretion",
    def: "A decision by an agency not to take enforcement action against certain conduct under stated conditions. It is not an approval.",
  },
  {
    term: "Research use only",
    def: "A label on products sold for laboratory use. FDA treats the label as insufficient when other evidence shows the product is intended for human use.",
  },
  {
    term: "Certificate of analysis",
    def: "A document from a manufacturer or laboratory describing the identity, purity, and testing of a specific lot of a substance.",
  },
  {
    term: "Immunogenicity",
    def: "The ability of a substance to provoke an immune response, such as antibody formation.",
  },
  {
    term: "Angiogenesis",
    def: "The formation of new blood vessels. It supports healing and also supports tumor growth.",
  },
  { term: "Preclinical", def: "Research done in cells or animals before testing in people." },
  {
    term: "Systematic review",
    def: "A structured review that searches defined databases, applies set inclusion criteria, and assesses the quality of the studies found.",
  },
  {
    term: "Placebo effect",
    def: "Improvement that results from the expectation or context of treatment rather than from a specific action of the treatment.",
  },
  {
    term: "Regression to the mean",
    def: "The tendency of unusually bad symptoms to improve on average over time, which can make a treatment started at the worst moment appear effective.",
  },
  {
    term: "Retrospective study",
    def: "A study that looks back at records or recollections of events that already happened, rather than following people forward on a plan.",
  },
  {
    term: "Tendinopathy",
    def: "A painful, often chronic condition of a tendon, usually involving overload and degeneration rather than simple inflammation.",
  },
  {
    term: "Osteoarthritis",
    def: "A degenerative joint condition involving cartilage and surrounding tissues, common in the knees, hips, and hands.",
  },
  {
    term: "MedWatch",
    def: "FDA's program for reporting adverse events and product problems with medicines and other products.",
  },
  {
    term: "S0 non-approved substances",
    def: "The anti-doping category that prohibits pharmacological substances not approved by a government health authority for human therapeutic use.",
  },
  {
    term: "Adverse event",
    def: "Any unwanted or harmful medical occurrence after exposure to a product, whether or not the product caused it.",
  },
  {
    term: "Gray market",
    def: "A market for products sold outside the regulated supply chain, often without clear identity, quality control, or accountability.",
  },
];

const refs: {
  n: number;
  cite: string;
  journal: string;
  detail: string;
  href: string;
  label?: string;
}[] = [
  {
    n: 1,
    cite: 'Poolton JT, Minett J, Kazmi A. "Human evidence for BPC-157 in orthopaedic and regenerative medicine: a systematic review of efficacy and safety."',
    journal: "Acta Orthopaedica Belgica.",
    detail: "2026;92(3). PROSPERO CRD420261406325.",
    href: "https://doi.org/10.52628/92.3.15837",
  },
  {
    n: 2,
    cite: 'Mateescu DM, Gavrilescu DM, Constantinescu FE, et al. "BPC-157 as an investigational peptide therapeutic: biopharmaceutical challenges, formulation strategies, and translational development barriers."',
    journal: "Pharmaceutics.",
    detail: "2026;18(5):625.",
    href: "https://doi.org/10.3390/pharmaceutics18050625",
  },
  {
    n: 3,
    cite: 'McGuire FP, Martinez R, Lenz A, Skinner L, Cushman DM. "Regeneration or risk? A narrative review of BPC-157 for musculoskeletal healing."',
    journal: "Current Reviews in Musculoskeletal Medicine.",
    detail: "2025;18(12):611-619.",
    href: "https://doi.org/10.1007/s12178-025-09990-7",
  },
  {
    n: 4,
    cite: 'Author search of PubMed (NCBI E-utilities) on December 10, 2026: ("BPC 157"[tiab] OR "BPC-157"[tiab] OR "BPC157"[tiab] OR "pentadecapeptide BPC"[tiab]) returned 236 records; 176 listed P. Sikiric or S. Seiwerth as an author; none carried a Clinical Trial or Randomized Controlled Trial publication type.',
    journal: "National Library of Medicine.",
    detail: "Search repeated by the author; counts change as records are added.",
    href: "https://pubmed.ncbi.nlm.nih.gov/?term=%28%22BPC+157%22%5Btiab%5D+OR+%22BPC-157%22%5Btiab%5D+OR+%22BPC157%22%5Btiab%5D+OR+%22pentadecapeptide+BPC%22%5Btiab%5D%29",
    label: "Run the search",
  },
  {
    n: 5,
    cite: 'Regulatory Affairs Professionals Society. "FDA advisory committee backs two controversial peptides."',
    journal: "RAPS Regulatory Focus.",
    detail: "July 2026.",
    href: "https://www.raps.org/resource/fda-advisory-committee-backs-two-controversial-peptides.html",
  },
  {
    n: 6,
    cite: 'Department of Health and Human Services. "Enforcement discretion policy regarding 503A compounding using certain peptide bulk drug substances" (notice of availability).',
    journal: "Federal Register.",
    detail: "2026;91(209):68526 (FR Doc. 2026-22192), October 30, 2026. Docket HHS-OASH-2026-0496.",
    href: "https://www.govinfo.gov/content/pkg/FR-2026-10-30/pdf/2026-22192.pdf",
  },
  {
    n: 7,
    cite: 'Michigan Legislature. "Michigan Compiled Laws section 333.17748: pharmacy, manufacturer, wholesale distributor; license required; compounding services."',
    journal: "Michigan Public Health Code.",
    detail: "Accessed December 2026.",
    href: "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-333-17748",
  },
  {
    n: 8,
    cite: 'Wisconsin Legislature. "Wisconsin Statutes section 450.065: nonresident pharmacies."',
    journal: "Wisconsin Statutes, chapter 450.",
    detail: "Accessed December 2026.",
    href: "https://docs.legis.wisconsin.gov/statutes/statutes/450/065",
  },
  {
    n: 9,
    cite: "U.S. Food and Drug Administration. Warning letter to Royal Peptides LLC, MARCS-CMS 734884.",
    journal: "FDA.gov.",
    detail: "August 24, 2026.",
    href: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/royal-peptides-llc-734884-08242026",
  },
  {
    n: 10,
    cite: 'Centers for Disease Control and Prevention. "Spinal and paraspinal infections associated with contaminated methylprednisolone acetate injections: Michigan, 2012-2013."',
    journal: "MMWR Morbidity and Mortality Weekly Report.",
    detail: "2013;62(19):377-381.",
    href: "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6219a1.htm",
  },
  {
    n: 11,
    cite: 'U.S. Food and Drug Administration. "Definition of the term biological product" (final rule defining a protein as an amino acid polymer greater than 40 amino acids; 21 CFR 600.3(h)(6)).',
    journal: "Federal Register.",
    detail: "2020;85(35):10057-10063, February 21, 2020.",
    href: "https://www.govinfo.gov/content/pkg/FR-2020-02-21/html/2020-03505.htm",
  },
  {
    n: 12,
    cite: "Moiz A, O'Keefe EL, O'Keefe JH. \"Dangers of injectable peptides and other unregulated biohacking drugs.\"",
    journal: "Missouri Medicine.",
    detail: "2026;123(4):337-343.",
    href: "https://pubmed.ncbi.nlm.nih.gov/42757290/",
    label: "View on PubMed",
  },
  {
    n: 13,
    cite: 'DailyMed. "VYLEESI (bremelanotide) injection: prescribing information, indications and usage."',
    journal: "National Library of Medicine, DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf",
  },
  {
    n: 14,
    cite: 'DailyMed. "EGRIFTA WR (tesamorelin) kit: prescribing information, indications and usage."',
    journal: "National Library of Medicine, DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=839334d3-8c1d-4c26-9036-2ab524a6ea75",
  },
  {
    n: 15,
    cite: 'Sikiric P, Seiwerth S, Rucman R, et al. "Focus on ulcerative colitis: stable gastric pentadecapeptide BPC 157."',
    journal: "Current Medicinal Chemistry.",
    detail: "2012;19(1):126-132.",
    href: "https://doi.org/10.2174/092986712803414015",
  },
  {
    n: 16,
    cite: 'Vasireddi N, Hahamyan H, Salata MJ, et al. "Emerging use of BPC-157 in orthopaedic sports medicine: a systematic review."',
    journal: "HSS Journal.",
    detail: "2025;21(4):485-495.",
    href: "https://doi.org/10.1177/15563316251355551",
  },
  {
    n: 17,
    cite: 'He L, Feng D, Guo H, et al. "Pharmacokinetics, distribution, metabolism, and excretion of body-protective compound 157, a potential drug for treating various wounds, in rats and dogs."',
    journal: "Frontiers in Pharmacology.",
    detail: "2022;13:1026182.",
    href: "https://doi.org/10.3389/fphar.2022.1026182",
  },
  {
    n: 18,
    cite: 'Magliano M. "Menopausal arthralgia: fact or fiction."',
    journal: "Maturitas.",
    detail: "2010;67(1):29-33.",
    href: "https://doi.org/10.1016/j.maturitas.2010.04.009",
  },
  {
    n: 19,
    cite: 'Xie Z, Tang R, Huang F, et al. "Menopausal arthralgia and longitudinal changes in sex hormones and climacteric symptoms."',
    journal: "BMC Medicine.",
    detail: "2026;24(1).",
    href: "https://doi.org/10.1186/s12916-026-05118-x",
  },
  {
    n: 20,
    cite: 'U.S. Food and Drug Administration. "FDA approves labeling changes to menopausal hormone therapy products" (press announcement).',
    journal: "FDA.gov.",
    detail: "February 12, 2026.",
    href: "https://www.fda.gov/news-events/press-announcements/fda-approves-labeling-changes-menopausal-hormone-therapy-products",
  },
  {
    n: 21,
    cite: 'Yettapu D, Miryala M, Patel V, et al. "Chatbots and social media-embedded AI assistants provide inconsistent information on the use of unregulated peptides marketed for musculoskeletal recovery."',
    journal: "HSS Journal.",
    detail: "2026.",
    href: "https://doi.org/10.1177/15563316261503920",
  },
  {
    n: 22,
    cite: 'Obana KK, Weiss DL, Chen JY, et al. "Patients use Google to ask questions about the structure, function, and risks of peptide use in orthopaedic surgery."',
    journal: "Arthroscopy, Sports Medicine, and Rehabilitation.",
    detail: "2026.",
    href: "https://doi.org/10.1002/ars2.70084",
  },
  {
    n: 23,
    cite: 'Venkatakrishnan AJ, Marwaha A, Gregg CJ, et al. "Rising documented use of unapproved BPC-157 and associated patient-reported outcomes curated from clinical notes."',
    journal: "Biology Methods and Protocols.",
    detail: "2026;11(1):bpag061.",
    href: "https://doi.org/10.1093/biomethods/bpag061",
  },
  {
    n: 24,
    cite: 'Sikiric P, Seiwerth S, Skrtic A, et al. "Stable gastric pentadecapeptide BPC 157 as a therapy and safety key: a special beneficial pleiotropic effect controlling and modulating angiogenesis and the NO-system."',
    journal: "Pharmaceuticals (Basel).",
    detail: "2025;18(6):928.",
    href: "https://doi.org/10.3390/ph18060928",
  },
  {
    n: 25,
    cite: 'Sun D, Gao W, Hu H, Zhou S. "Why 90% of clinical drug development fails and how to improve it?"',
    journal: "Acta Pharmaceutica Sinica B.",
    detail: "2022;12(7):3049-3062.",
    href: "https://doi.org/10.1016/j.apsb.2022.02.002",
  },
  {
    n: 26,
    cite: 'Lee E, Padgett B. "Intra-articular injection of BPC 157 for multiple types of knee pain."',
    journal: "Alternative Therapies in Health and Medicine.",
    detail: "2021;27(4):8-13.",
    href: "https://pubmed.ncbi.nlm.nih.gov/34324435/",
    label: "View on PubMed",
  },
  {
    n: 27,
    cite: 'Lee E, Walker C, Ayadi B. "Effect of BPC-157 on symptoms in patients with interstitial cystitis: a pilot study."',
    journal: "Alternative Therapies in Health and Medicine.",
    detail: "2024;30(10):12-17.",
    href: "https://pubmed.ncbi.nlm.nih.gov/39325560/",
    label: "View on PubMed",
  },
  {
    n: 28,
    cite: 'Lee E, Burgess K. "Safety of intravenous infusion of BPC157 in humans: a pilot study."',
    journal: "Alternative Therapies in Health and Medicine.",
    detail: "2025;31(5):20-24.",
    href: "https://pubmed.ncbi.nlm.nih.gov/40131143/",
    label: "View on PubMed",
  },
  {
    n: 29,
    cite: 'Tham A, Hodgkins CW, Kennedy JG. "Investigational peptides in orthopaedic practice: evidence, safety, and patient counseling for BPC-157, thymosin beta-4, and TB-500."',
    journal: "Journal of the American Academy of Orthopaedic Surgeons.",
    detail: "2026.",
    href: "https://doi.org/10.5435/JAAOS-D-26-00049",
  },
  {
    n: 30,
    cite: 'Mendias CL, Awan TM. "Safety and efficacy of approved and unapproved peptide therapies for musculoskeletal injuries and athletic performance."',
    journal: "Sports Medicine.",
    detail: "2026;56(8):1921-1935.",
    href: "https://doi.org/10.1007/s40279-026-02437-0",
  },
  {
    n: 31,
    cite: 'U.S. Food and Drug Administration. "Certain bulk drug substances for use in compounding that may present significant safety risks."',
    journal: "FDA.gov.",
    detail: "Content current as of April 22, 2026.",
    href: "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks",
  },
  {
    n: 32,
    cite: 'Cleveland Clinic Health Essentials. "What you need to know about BPC-157," with Layth Tumah, MD.',
    journal: "Cleveland Clinic.",
    detail: "Published October 13, 2026.",
    href: "https://health.clevelandclinic.org/bpc-157-peptide",
  },
  {
    n: 33,
    cite: 'Ashraf AR, Mackey TK, Schmidt J, et al. "Safety and risk assessment of no-prescription online semaglutide purchases."',
    journal: "JAMA Network Open.",
    detail: "2024;7(8):e2428280.",
    href: "https://doi.org/10.1001/jamanetworkopen.2024.28280",
  },
  {
    n: 34,
    cite: 'Branine N. "Online-sourced retatrutide complicating impending diabetic ketoacidosis in a patient with type 1 diabetes and concurrent Shigella gastroenteritis."',
    journal: "Cureus.",
    detail: "2026;18(8):e115260.",
    href: "https://doi.org/10.7759/cureus.115260",
  },
  {
    n: 35,
    cite: 'Vanhee C, Francotte A, Janvier S, Deconinck E. "The occurrence of putative cognitive enhancing research peptides in seized pharmaceutical preparations: an incentive for controlling agencies to prepare for future encounters of the kind."',
    journal: "Drug Testing and Analysis.",
    detail: "2020;12(3):371-381.",
    href: "https://doi.org/10.1002/dta.2717",
  },
  {
    n: 36,
    cite: 'U.S. Food and Drug Administration. "Compounding laws and policies."',
    journal: "FDA.gov.",
    detail: "Accessed December 2026.",
    href: "https://www.fda.gov/drugs/human-drug-compounding/compounding-laws-and-policies",
  },
  {
    n: 37,
    cite: 'U.S. Food and Drug Administration. "Drug development process, step 3: clinical research."',
    journal: "FDA.gov.",
    detail: "Accessed December 2026.",
    href: "https://www.fda.gov/patients/drug-development-process/step-3-clinical-research",
  },
  {
    n: 38,
    cite: 'Mellor R, Bennell K, Grimaldi A, et al. "Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy: prospective, single blinded, randomised clinical trial."',
    journal: "BMJ.",
    detail: "2018;361:k1662.",
    href: "https://doi.org/10.1136/bmj.k1662",
  },
  {
    n: 39,
    cite: 'Bliddal H, Bays H, Czernichow S, et al. "Once-weekly semaglutide in persons with obesity and knee osteoarthritis."',
    journal: "New England Journal of Medicine.",
    detail: "2024;391(17):1573-1583.",
    href: "https://doi.org/10.1056/NEJMoa2403664",
  },
  {
    n: 40,
    cite: 'U.S. Food and Drug Administration. "Bulk drug substances used in compounding under section 503A of the FD&C Act."',
    journal: "FDA.gov.",
    detail: "Content current as of May 14, 2026.",
    href: "https://www.fda.gov/drugs/human-drug-compounding/bulk-drug-substances-used-compounding-under-section-503a-fdc-act",
  },
  {
    n: 41,
    cite: 'DLA Piper. "FDA AdComm recommends adding six peptides to bulk list."',
    journal: "DLA Piper Insights.",
    detail: "July 31, 2026.",
    href: "https://www.dlapiper.com/en-lu/insights/publications/2026/07/fda-adcomm-recommends-adding-six-peptides-to-bulk-list",
  },
  {
    n: 42,
    cite: 'FDA Law Blog. "The PEPTIDE-L wave reaches HHS: enforcement discretion, not the finish line."',
    journal: "FDA Law Blog.",
    detail: "October 2026.",
    href: "https://www.thefdalawblog.com/2026/10/the-peptide-l-wave-reaches-hhs-enforcement-discretion-not-the-finish-line/",
  },
  {
    n: 43,
    cite: 'Polsinelli. "Kentucky holds the line on peptide compounding" (analysis of the Kentucky Board of Pharmacy decision to enforce 201 KAR 2:076 as written for the six peptides).',
    journal: "Polsinelli Publications.",
    detail: "November 2026.",
    href: "https://www.polsinelli.com/publications/kentucky-holds-the-line-on-peptide-compounding",
  },
  {
    n: 44,
    cite: "U.S. Food and Drug Administration. Warning letter to Peak Performance Peptides, MARCS-CMS 735127.",
    journal: "FDA.gov.",
    detail: "August 24, 2026.",
    href: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/peak-performance-peptides-735127-08242026",
  },
  {
    n: 45,
    cite: "U.S. Food and Drug Administration. Warning letter to Gram Peptides, MARCS-CMS 721806.",
    journal: "FDA.gov.",
    detail: "March 31, 2026.",
    href: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/gram-peptides-721806-03312026",
  },
  {
    n: 46,
    cite: 'FDA Law Blog. "Twenty-eight letters, one refrain: FDA\'s Thanksgiving-week telehealth sweep targets "FDA-registered," "clinically proven," and logos on the vial."',
    journal: "FDA Law Blog.",
    detail: "December 10, 2026.",
    href: "https://www.thefdalawblog.com/2026/12/twenty-eight-letters-one-refrain-fdas-thanksgiving-week-telehealth-sweep-targets-fda-registered-clinically-proven-and-logos-on-the-vial/",
  },
  {
    n: 47,
    cite: 'U.S. Food and Drug Administration. "MedWatch: the FDA Safety Information and Adverse Event Reporting Program."',
    journal: "FDA.gov.",
    detail: "Accessed December 2026.",
    href: "https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program",
  },
  {
    n: 48,
    cite: 'Michigan Department of Licensing and Regulatory Affairs. "Michigan Professional Licensing User System (MiPLUS): verify a license and file a complaint."',
    journal: "michigan.gov/lara.",
    detail: "Accessed December 2026.",
    href: "https://www.michigan.gov/en/lara/bureau-list/bpl/miplus",
  },
  {
    n: 49,
    cite: 'Michigan Department of Attorney General. "Consumer protection: file a complaint (toll-free 877-765-8388)."',
    journal: "michigan.gov/ag.",
    detail: "Accessed December 2026.",
    href: "https://www.michigan.gov/ag/consumer-protection",
  },
  {
    n: 50,
    cite: 'Poison Control (American Association of Poison Control Centers network). "Poison help: 1-800-222-1222 or the online tool."',
    journal: "poison.org.",
    detail: "Accessed December 2026.",
    href: "https://www.poison.org/",
  },
  {
    n: 51,
    cite: 'Wisconsin Department of Safety and Professional Services. "Pharmacy Examining Board" (related credentials include Pharmacy In-State and Pharmacy Out-of-State; authority under Wisconsin Statutes chapter 450).',
    journal: "dsps.wi.gov.",
    detail: "Accessed December 2026.",
    href: "https://dsps.wi.gov/a-z-boards-and-councils-list/pharmacy/",
  },
  {
    n: 52,
    cite: 'Wisconsin Department of Safety and Professional Services. "Look up a credential; look up orders and discipline."',
    journal: "dsps.wi.gov.",
    detail: "Accessed December 2026.",
    href: "https://dsps.wi.gov/pages/Home.aspx",
  },
  {
    n: 53,
    cite: 'Wisconsin Department of Agriculture, Trade and Consumer Protection. "Consumer protection hotline (800) 422-7128."',
    journal: "datcp.wi.gov.",
    detail: "Accessed December 2026.",
    href: "https://datcp.wi.gov/Pages/Homepage.aspx",
  },
  {
    n: 54,
    cite: 'U.S. Food and Drug Administration. "FDA warns 30 telehealth companies against illegal marketing of compounded GLP-1s" (press announcement).',
    journal: "FDA.gov.",
    detail: "March 3, 2026.",
    href: "https://www.fda.gov/news-events/press-announcements/fda-warns-30-telehealth-companies-against-illegal-marketing-compounded-glp-1s",
  },
  {
    n: 55,
    cite: 'Kolasinski SL, Neogi T, Hochberg MC, et al. "2019 American College of Rheumatology/Arthritis Foundation guideline for the management of osteoarthritis of the hand, hip, and knee."',
    journal: "Arthritis Care & Research.",
    detail: "2020;72(2):149-162.",
    href: "https://doi.org/10.1002/acr.24131",
  },
  {
    n: 56,
    cite: 'Pavlova AV, Shim JSC, Moss R, et al. "Effect of resistance exercise dose components for tendinopathy management: a systematic review with meta-analysis."',
    journal: "British Journal of Sports Medicine.",
    detail: "2023;57(20):1327-1334.",
    href: "https://doi.org/10.1136/bjsports-2022-105754",
  },
  {
    n: 57,
    cite: 'Qaseem A, Kansagara D, Forciea MA, Cooke M, Denberg TD. "Management of chronic insomnia disorder in adults: a clinical practice guideline from the American College of Physicians."',
    journal: "Annals of Internal Medicine.",
    detail: "2016;165(2):125-133.",
    href: "https://doi.org/10.7326/M15-2175",
  },
  {
    n: 58,
    cite: 'U.S. Anti-Doping Agency. "BPC-157: what athletes should know about the prohibited experimental peptide."',
    journal: "USADA.org.",
    detail: "Accessed December 2026.",
    href: "https://www.usada.org/substance/bpc-157/",
  },
  {
    n: 59,
    cite: 'Jozwiak M, Bauer M, Kamysz W, Kleczkowska P. "Multifunctionality and possible medical application of the BPC 157 peptide: literature and patent review."',
    journal: "Pharmaceuticals (Basel).",
    detail: "2025;18(2):185.",
    href: "https://doi.org/10.3390/ph18020185",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};
