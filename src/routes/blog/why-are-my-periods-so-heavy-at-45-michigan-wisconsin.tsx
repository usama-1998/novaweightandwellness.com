import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BlogLayout } from "@/components/blog/BlogLayout";

import img01 from "@/assets/blog/heavy-periods-45-hero-woman-bedroom-winter-grand-rapids-michigan.webp";
import img03 from "@/assets/blog/heavy-periods-tracking-calendar-circled-days-kitchen-table.webp";
import img23 from "@/assets/blog/heavy-periods-woman-carrying-spare-cardigan-work-milwaukee.webp";
import img14 from "@/assets/blog/heavy-periods-friends-talking-traverse-city-cafe.webp";
import img11 from "@/assets/blog/heavy-periods-woman-talking-with-pharmacist-michigan.webp";
import img05 from "@/assets/blog/heavy-periods-blood-tests-ferritin-complete-blood-count-lab.webp";
import img08 from "@/assets/blog/iron-rich-meal-lentils-spinach-beef-cherries-heavy-periods.webp";
import img04 from "@/assets/blog/heavy-periods-nurse-practitioner-listening-patient-wisconsin-clinic.webp";
import img06 from "@/assets/blog/heavy-periods-pelvic-ultrasound-fibroids-imaging.webp";
import img19 from "@/assets/blog/heavy-periods-woman-reviewing-results-before-appointment-detroit.webp";
import img17 from "@/assets/blog/heavy-periods-outpatient-gynecology-procedure-room.webp";
import img15 from "@/assets/blog/heavy-periods-strength-training-home-gym-winter-midlife-woman.webp";
import img22 from "@/assets/blog/heavy-periods-cramp-relief-hot-water-bottle-ann-arbor-home.webp";
import img20 from "@/assets/blog/heavy-periods-pads-tampons-menstrual-cup-options.webp";
import img13 from "@/assets/blog/heavy-periods-rural-care-access-upper-peninsula-winter-road.webp";
import img10 from "@/assets/blog/heavy-periods-telehealth-visit-rural-wisconsin-farmhouse.webp";
import img12 from "@/assets/blog/heavy-periods-woman-writing-symptom-notes-madison-evening.webp";
import img09 from "@/assets/blog/heavy-periods-fatigue-woman-resting-lake-michigan-shore.webp";
import img07 from "@/assets/blog/heavy-periods-gynecologist-explaining-uterus-model-options.webp";
import img18 from "@/assets/blog/heavy-periods-relief-woman-walking-door-county-wisconsin.webp";

const SLUG = "why-are-my-periods-so-heavy-at-45-michigan-wisconsin";
const PAGE_URL = `https://novaweightandwellness.com/blog/${SLUG}`;
const PAGE_TITLE =
  "Why Are My Periods So Heavy at 45? A Complete Guide for Women in Michigan and Wisconsin";

export const Route = createFileRoute("/blog/why-are-my-periods-so-heavy-at-45-michigan-wisconsin")({
  head: () => ({
    links: [{ rel: "canonical", href: PAGE_URL }],
    meta: [
      { title: "Why Are My Periods So Heavy at 45? | MI & WI Guide | Novaleo" },
      {
        name: "description",
        content:
          "Why are periods so heavy at 45? Causes, clots, flooding, iron, tests and treatments, explained for women in Michigan and Wisconsin, with references.",
      },
      {
        name: "keywords",
        content:
          "heavy periods at 45, heavy periods in perimenopause, why is my period so heavy all of a sudden, blood clots during period at 45, period lasting 10 days, flooding periods, two periods in one month, heavy periods and fatigue",
      },
      { property: "og:title", content: PAGE_TITLE },
      {
        property: "og:description",
        content:
          "Heavy periods, clots and flooding in perimenopause: the causes to rule out, the tests to ask for, every treatment, and when to get emergency care. For Michigan and Wisconsin women.",
      },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "article" },
      { property: "og:image", content: "https://novaweightandwellness.com/og-image-v6.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      {
        name: "twitter:description",
        content:
          "Why are periods so heavy at 45? Causes, clots, flooding, iron, tests and treatments, explained for women in Michigan and Wisconsin, with references.",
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
  { id: "the-short-answer", label: "The Short Answer" },
  { id: "is-this-an-emergency", label: "First, Is This an Emergency?" },
  { id: "what-counts-as-heavy", label: "What Counts as a Heavy Period" },
  { id: "why-45", label: "What Changes Around 45" },
  { id: "your-pattern", label: "What Your Pattern May Be Telling You" },
  { id: "the-nine-causes", label: "The Nine Causes of Abnormal Bleeding" },
  { id: "fibroids", label: "Fibroids" },
  { id: "adenomyosis", label: "Adenomyosis" },
  { id: "polyps", label: "Polyps" },
  { id: "ovulatory-dysfunction", label: "Irregular Ovulation and Perimenopause" },
  { id: "hyperplasia-and-cancer", label: "Precancer and Cancer of the Lining" },
  { id: "bleeding-disorders", label: "Bleeding Disorders" },
  { id: "medications-and-devices", label: "Medicines and Devices" },
  { id: "thyroid-and-medical-causes", label: "Thyroid and Other Medical Causes" },
  { id: "iron-deficiency", label: "Iron Deficiency and Anemia" },
  { id: "pregnancy-and-contraception", label: "Pregnancy and Contraception at 45" },
  { id: "the-evaluation", label: "What a Thorough Evaluation Looks Like" },
  { id: "imaging-and-biopsy", label: "Imaging, Biopsy, and Hysteroscopy" },
  { id: "understanding-results", label: "Understanding Your Results" },
  { id: "choosing-a-treatment", label: "How to Choose a Treatment" },
  { id: "non-hormonal-treatment", label: "Non-Hormonal Treatments" },
  { id: "hormonal-treatment", label: "Hormonal Treatments" },
  { id: "fibroid-medicines", label: "Medicines for Fibroids" },
  { id: "uterus-sparing-procedures", label: "Procedures That Keep Your Uterus" },
  { id: "hysterectomy", label: "Hysterectomy" },
  { id: "hormone-therapy-and-bleeding", label: "Hormone Therapy and Bleeding" },
  { id: "lifestyle-and-supplements", label: "Food, Movement, Sleep, and Supplements" },
  { id: "michigan-and-wisconsin", label: "Care in Michigan and Wisconsin" },
  { id: "prepare-for-your-visit", label: "Preparing for Your Appointment" },
  { id: "four-stories", label: "Four Illustrative Stories" },
  { id: "myths", label: "Myths That Keep Women Bleeding" },
  { id: "other-conditions", label: "If You Have Other Health Conditions" },
  { id: "how-we-help", label: "Where Novaleo Fits" },
  { id: "faq", label: "Frequently Asked Questions" },
  { id: "glossary", label: "Glossary" },
  { id: "references", label: "References" },
];

function BlogComponent() {
  return (
    <BlogLayout
      title={PAGE_TITLE}
      author="Kathryn Long, NP-C"
      date="2026-12-28"
      readTime="107 min read"
      heroImg={img01}
      heroAlt={
        "A woman in her mid 40s sitting on the edge of a bed in a Grand Rapids, Michigan home on a snowy morning with a hand resting on her lower abdomen"
      }
      tocItems={tocItems}
      slug={SLUG}
      breadcrumbTitle="Heavy Periods at 45"
      eyebrow="Perimenopause and Period Health"
      faqSchema={faqSchema}
      relatedPosts={[
        {
          slug: "perimenopause-in-your-30s-michigan-wisconsin",
          title: "Perimenopause Isn't Just an Over-40 Thing",
        },
        {
          slug: "hair-loss-women-35-to-55-michigan-wisconsin",
          title: "Why Is My Hair Thinning? Hair Loss in Women 35 to 55",
        },
        {
          slug: "hot-flashes-night-sweats-women-michigan-wisconsin",
          title: "Hot Flashes and Night Sweats: The Complete Guide",
        },
        {
          slug: "bioidentical-hormone-therapy-guide-michigan-wisconsin",
          title: "The Complete Guide to Bioidentical Hormone Therapy",
        },
        {
          slug: "normal-tsh-hypothyroid-symptoms-michigan-wisconsin",
          title: "My TSH Is 'Normal' But I'm Exhausted",
        },
        {
          slug: "menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin",
          title: "Menopause After 50: Weight, Bones, Heart, and Sleep",
        },
      ]}
    >
      <Callout title="Please read this first">
        <p>
          {
            "Informational purposes only. This article is written for education and does not constitute medical advice. It cannot examine you, and it cannot replace a clinician who knows your history. If you are bleeding through a pad or tampon every hour for more than two hours, feel faint or short of breath, have chest pain, or might be pregnant, seek emergency care now. The short stories in this guide are illustrative composites, not real patients, and the photographs are AI-generated illustrations that do not show real people. This content was written under the name of Kathryn Long, NP-C and is intended for review by a licensed clinician before any clinical application."
          }
        </p>
      </Callout>
      <section id="the-morning-you-start-planning">
        <H2>{"The Morning You Start Planning Your Life Around a Bathroom"}</H2>
        <P>
          {
            "It usually does not begin with a dramatic event. It begins with a second pad in your work bag, then a change of clothes in the trunk of your car. You start choosing the aisle seat at your daughter's choir concert. You wear the dark pants to the meeting. You set an alarm for 3 a.m. on the second night of your period, because you have learned what happens if you sleep straight through. And one day you catch yourself doing the math on a two hour drive from Traverse City to Grand Rapids, or from Wausau down to Madison, and working out where the rest stops are."
          }
        </P>
        <P>{"Then you type the question into your phone. Why are my periods so heavy at 45?"}</P>
        <P>
          {
            "If that is how you arrived here, I want you to hear three things before anything else. First, this is common. A large study of women going through the menopausal transition, which included women in southeastern Michigan, asked them to keep daily bleeding calendars for up to ten years. More than a third had at least three episodes of heavy bleeding lasting three days or more, and more than three in four had at least three periods that lasted ten days or longer"
          }
          <C n={1} />
          {
            ". You are not the only woman in your circle dealing with this, even if nobody has said so at book club."
          }
        </P>
        <P>
          {
            "Second, common is not the same as normal, and it is certainly not the same as something you have to put up with. Some causes of heavy bleeding at this age are harmless hormonal shifts. Others are fibroids, polyps, adenomyosis, a thyroid problem, a bleeding disorder that was never diagnosed, a medication effect, or, less often, a precancerous or cancerous change in the lining of the uterus. You cannot tell these apart by how the blood looks. A clinician can, usually with a small number of well chosen tests."
          }
        </P>
        <P>
          {
            "Third, there are many effective treatments, and most of them do not involve removing your uterus. Some are pills you take only on your heaviest days. Some are small devices placed in the office. Some are outpatient procedures. Hysterectomy is one option among many, and for some women it is the right one, but it should be a choice you make with full information, never the only door you were shown."
          }
        </P>
        <P>
          {
            "This guide is long on purpose. I wrote it for women in Michigan and Wisconsin who want the whole picture in one place: what counts as heavy, what changes in your body around 45, every major cause, which tests answer which questions, what each treatment has actually been shown to do, what to watch for, and how to get care when the nearest gynecologist is an hour away and it is snowing. You can read it from start to finish or jump to the part you need. If you only have five minutes, read the next two sections."
          }
        </P>
      </section>
      <section id="the-short-answer">
        <H2>{"The Short Answer, Before the Long One"}</H2>
        <P>
          {
            "The most common reason periods become heavier around 45 is that you are in perimenopause, the years leading up to your final period. Ovulation becomes less regular. In cycles where you do not ovulate, or ovulate weakly, you make less progesterone, the hormone that steadies the uterine lining. Estrogen can still run high, sometimes higher than it did in your thirties"
          }
          <C n={2} />
          {
            ". A lining that is built up by estrogen and not steadied by progesterone tends to shed late, heavily, and unpredictably."
          }
        </P>
        <P>
          {
            "But perimenopause is a diagnosis that should be reached, not assumed. The same years are when fibroids are at their most common, when adenomyosis often causes the most trouble, when polyps become more frequent, and when the risk of changes in the uterine lining begins to matter"
          }
          <C n={[3, 4, 5]} />
          {
            ". More than one cause can be present at the same time. The international classification doctors use for abnormal bleeding was built around exactly that fact"
          }
          <C n={[6, 7]} />
          {"."}
        </P>
        <Callout title={"The short version, in ten points"}>
          <UL>
            <li>
              {
                "Heavy means your bleeding interferes with your life, or you are soaking through protection, passing large clots, or bleeding longer than about eight days. You do not need to measure it to deserve care"
              }
              <C n={[7, 8]} />
              {"."}
            </li>
            <li>
              {
                "Perimenopause is a frequent cause at 45, but fibroids, polyps, adenomyosis, thyroid disease, bleeding disorders, medicines, and changes in the uterine lining all need to be considered"
              }
              <C n={6} />
              {"."}
            </li>
            <li>
              {
                "Bleeding between periods, bleeding after sex, or any bleeding after 12 months with no period needs prompt evaluation"
              }
              <C n={9} />
              {"."}
            </li>
            <li>
              {
                "Ask for a complete blood count and a ferritin. Iron deficiency can cause exhaustion, breathlessness, restless legs, and poor concentration even before you are anemic"
              }
              <C n={10} />
              {"."}
            </li>
            <li>
              {
                'A pelvic ultrasound is often the first imaging test. It can miss some polyps and small fibroids inside the cavity, so ask what the next step is if the result is "normal" and you are still bleeding'
              }
              <C n={11} />
              {"."}
            </li>
            <li>
              {
                "At 45 and older, many clinicians recommend an endometrial biopsy as part of the first evaluation of abnormal bleeding. Ask whether you need one"
              }
              <C n={12} />
              {"."}
            </li>
            <li>
              {
                "The levonorgestrel IUD is one of the most effective medical treatments for heavy periods"
              }
              <C n={[13, 14]} />
              {"."}
            </li>
            <li>
              {
                "Tranexamic acid, taken only on heavy days, is a proven non-hormonal option, but it is not safe for everyone, especially with a history of blood clots"
              }
              <C n={15} />
              {"."}
            </li>
            <li>
              {
                "Ablation, fibroid procedures, and hysterectomy are real options when medicine is not enough or not wanted. Each has trade-offs that deserve a proper conversation"
              }
              <C n={[16, 17]} />
              {"."}
            </li>
            <li>
              {
                "You can still get pregnant at 45. Heavy or missed periods are a reason to take a pregnancy test, and most treatments for bleeding are not contraception"
              }
              <C n={18} />
              {"."}
            </li>
          </UL>
        </Callout>
        <P>
          {
            'What should you do this week? Write down the first day of your last three periods, how many days each lasted, how often you changed protection on the worst day, and whether you passed clots. Book an appointment and say the words "heavy menstrual bleeding" and "I want my iron checked." That small amount of preparation can change the entire visit.'
          }
        </P>
      </section>
      <section id="is-this-an-emergency">
        <H2>{"First: Is This an Emergency?"}</H2>
        <P>
          {
            "Before we talk about causes, we need to deal with safety. Most heavy periods are not emergencies. Some are, and the women who have them often wait too long because they have spent years being told that heavy periods are just part of being a woman."
          }
        </P>
        <P>{"Call 911 or go to an emergency department if any of the following are true:"}</P>
        <UL>
          <li>
            {
              "You are soaking through at least one pad or tampon every hour for more than two hours in a row."
            }
          </li>
          <li>{"You feel faint, you have passed out, or the room goes dim when you stand up."}</li>
          <li>{"Your heart is racing or pounding while you are at rest."}</li>
          <li>{"You are short of breath, or you have chest pain."}</li>
          <li>{"You are passing very large clots along with any of the symptoms above."}</li>
          <li>{"You might be pregnant and you are bleeding or in significant pain."}</li>
          <li>{"You take a blood thinner and the bleeding will not slow."}</li>
        </UL>
        <P>
          {
            "Heavy, sudden blood loss can drop your blood pressure and starve your organs of oxygen. The American College of Obstetricians and Gynecologists, usually shortened to ACOG, advises that the first step in acute heavy bleeding is to check for exactly these signs of instability, before anyone worries about the cause"
          }
          <C n={19} />
          {
            ". Emergency departments have treatments that can slow heavy uterine bleeding quickly, including intravenous and high dose oral hormones and tranexamic acid"
          }
          <C n={19} />
          {"."}
        </P>
        <P>
          {
            "Do not drive yourself if you feel lightheaded. This matters in our two states, where the closest emergency department may be a long stretch of two lane road away, and where black ice does not care that you are in a hurry. Call for help."
          }
        </P>
        <H3>{"When to call your clinician within a few days"}</H3>
        <P>
          {"The next group is not a 911 problem, but it should not wait for your annual visit:"}
        </P>
        <UL>
          <li>{"Periods that have become much heavier or longer over the past few months."}</li>
          <li>{"Bleeding that lasts more than eight days."}</li>
          <li>{"Periods coming closer together than every 24 days."}</li>
          <li>{"Any bleeding or spotting between periods."}</li>
          <li>{"Bleeding after sex."}</li>
          <li>{"New, severe, or worsening pelvic pain or pressure."}</li>
          <li>
            {
              "Tiredness, breathlessness on stairs, headaches, pica (craving ice, for example), restless legs, or hair shedding along with heavy periods."
            }
          </li>
          <li>{"Any bleeding after you have gone 12 full months without a period."}</li>
        </UL>
        <P>
          {
            "That last item deserves its own sentence. Bleeding after menopause is never something to watch for a while. About nine in ten women with endometrial cancer have postmenopausal bleeding, and although most women with postmenopausal bleeding do not have cancer, roughly nine percent do in pooled studies, with lower estimates in North America"
          }
          <C n={20} />
          {
            ". In 2026, ACOG updated its advice so that most women with postmenopausal bleeding now receive both an ultrasound and a tissue sample at the first evaluation"
          }
          <C n={9} />
          {"."}
        </P>
        <Quote>
          {
            "If you take one thing from this section: a period that frightens you is reason enough to call. You do not have to prove it is heavy enough to matter."
          }
        </Quote>
        <Cta
          heading={"Not sure where your bleeding fits?"}
          body={
            "If you are in Michigan or Wisconsin and want help sorting what is urgent from what can be planned, a free assessment call is a place to start. It is not for emergencies."
          }
        />
      </section>
      <section id="what-counts-as-heavy">
        <H2>{"What Counts as a Heavy Period?"}</H2>
        <P>
          {
            "Women often ask me some version of the same thing: how do I know if mine is actually heavy, or if I am just complaining? The question itself tells me a great deal. Most of us have never seen anyone else's period. We learned what was normal from our mothers, our sisters, a health class in the eighth grade, and a television commercial that used blue liquid. If your mother also flooded and clotted, you may have grown up thinking that was simply how it went."
          }
        </P>
        <H3>{"The research definition and why it is not very useful at home"}</H3>
        <P>
          {
            "For decades, research studies defined heavy menstrual bleeding as more than 80 milliliters of blood lost per period, a threshold that traces back to population studies from the 1960s"
          }
          <C n={21} />
          {
            ". Eighty milliliters is a bit more than five tablespoons. The trouble is that almost nobody can measure it. Much of what comes out during a period is not blood, pads and tampons hold different amounts, and women's own sense of their flow does not line up neatly with laboratory measurements"
          }
          <C n={22} />
          {"."}
        </P>
        <H3>{"The definition that matters now"}</H3>
        <P>
          {
            "Modern guidance has moved away from milliliters. The United Kingdom's National Institute for Health and Care Excellence, known as NICE, defines heavy menstrual bleeding as excessive blood loss that interferes with a woman's physical, emotional, social, and material quality of life"
          }
          <C n={8} />
          {
            ". The International Federation of Gynecology and Obstetrics, known as FIGO, likewise treats heaviness as something the woman herself determines"
          }
          <C n={7} />
          {". In plain words, if your bleeding is changing how you live, it counts."}
        </P>
        <H3>{"The numbers FIGO uses for a normal cycle"}</H3>
        <P>
          {
            'Heaviness is only one part of the picture. FIGO describes a menstrual cycle using four features, and it is worth knowing all of them because "heavy" often travels with changes in the other three'
          }
          <C n={7} />
          {"."}
        </P>
        <Table
          head={["Feature", "Within the typical range", "Worth raising with a clinician"]}
          rows={[
            [
              <>{"How often"}</>,
              <>{"A period starting every 24 to 38 days"}</>,
              <>{"More often than every 24 days, or less often than every 38"}</>,
            ],
            [<>{"How long"}</>, <>{"8 days or fewer"}</>, <>{"More than 8 days"}</>],
            [
              <>{"How regular"}</>,
              <>{"Cycle length varies by about 7 to 9 days or less"}</>,
              <>{"Larger swings from one cycle to the next"}</>,
            ],
            [
              <>{"How heavy"}</>,
              <>{"You judge it as normal for you"}</>,
              <>{"It interferes with your life, or is clearly heavier than before"}</>,
            ],
            [
              <>{"Between periods"}</>,
              <>{"No bleeding"}</>,
              <>{"Any bleeding between periods or after sex"}</>,
            ],
          ]}
        />
        <P>
          {
            'In perimenopause, the "how regular" line is crossed by nearly everyone eventually. That is expected. It does not mean that every irregular or heavy pattern should be written off.'
          }
        </P>
        <H3>{"Practical signs you can check yourself"}</H3>
        <P>
          {"Here are the signals I listen for. Any one of them is enough to justify an evaluation:"}
        </P>
        <UL>
          <li>{"Changing a pad or tampon every hour or two on your heaviest days."}</li>
          <li>{"Needing double protection, such as a tampon plus a pad."}</li>
          <li>{"Getting up during the night to change."}</li>
          <li>{"Flooding through clothes, sheets, or a car seat."}</li>
          <li>{"Passing clots about the size of a quarter or larger."}</li>
          <li>{"Bleeding for more than a week."}</li>
          <li>{"Canceling work, exercise, travel, or time with family because of your period."}</li>
          <li>{"Feeling wiped out, dizzy, or breathless during or after your period."}</li>
        </UL>
        <P>
          {
            "The Centers for Disease Control and Prevention lists several of these same warning signs for heavy menstrual bleeding and encourages women to talk with a clinician about them"
          }
          <C n={23} />
          {"."}
        </P>
        <H3>{"A simple chart that does better than memory"}</H3>
        <P>
          {
            "If you want something more structured, the pictorial blood loss assessment chart is a tool in which you record each pad or tampon and how soaked it was. In the original study, a score of 100 or more identified heavy bleeding with better than 80 percent sensitivity and specificity"
          }
          <C n={24} />
          {
            ". A newer six question tool called SAMANTA was developed to screen for blood loss that interferes with quality of life, with a score of 3 or more out of 10 suggesting a problem"
          }
          <C n={22} />
          {
            ". You do not need either one to get care. They are useful when you have been brushed off, because a month of written records is hard to argue with."
          }
        </P>
        <P>
          {
            "If you prefer to keep it simple, write four things for each day of bleeding: the number of pads or tampons, how full they were, clot size, and what you could not do that day. A menstrual cup with volume markings can also give you a rough number, although it captures only what lands in the cup."
          }
        </P>
        <Fig
          src={img03}
          alt={
            "A paper calendar with several days circled in red beside a pen, a cup of tea, and a phone on a wooden kitchen table"
          }
          caption={
            "Three months of dates, days, and changes on the worst day tells a clinician more than any single description."
          }
        />
        <H3>{'"All of a sudden" heavy'}</H3>
        <P>
          {
            'A very common search is "why is my period so heavy all of a sudden." Sudden change deserves attention. It can be a single anovulatory cycle that let the lining build for longer than usual, which often looks like a late period followed by a flood. It can also be an early pregnancy loss, a polyp or fibroid that has started to bleed, a new medicine such as a blood thinner, a thyroid shift, or a problem with a copper IUD. One strange period may settle by itself. Two or three in a row, or one that triggers any of the emergency signs above, needs to be checked.'
          }
        </P>
      </section>
      <section id="why-45">
        <H2>{"What Changes in Your Body Around 45"}</H2>
        <P>
          {
            "To understand why bleeding changes now, it helps to understand what an ordinary cycle does when everything is running on schedule."
          }
        </P>
        <H3>{"The ordinary cycle, in four steps"}</H3>
        <OL>
          <li>
            {
              "In the first half of the cycle, a follicle in one ovary grows and makes estrogen. Estrogen builds up the lining of the uterus, called the endometrium."
            }
          </li>
          <li>{"Around the middle of the cycle, ovulation releases an egg."}</li>
          <li>
            {
              "The emptied follicle becomes the corpus luteum, which makes progesterone. Progesterone changes the lining from a thickening tissue into a stable, organized one."
            }
          </li>
          <li>
            {
              "If there is no pregnancy, progesterone and estrogen fall together, and the whole lining sheds in a coordinated way over a few days."
            }
          </li>
        </OL>
        <P>
          {
            "The key point is that progesterone is made in meaningful amounts only after ovulation. No ovulation, very little progesterone."
          }
        </P>
        <H3>{"What perimenopause does to that sequence"}</H3>
        <P>
          {
            "Perimenopause is not a steady decline in hormones. It is a period of instability. A study that took blood samples three times a week from women at different reproductive stages found that, as women moved through the menopausal transition, ovulatory cycles showed higher follicle stimulating hormone, higher luteinizing hormone, and higher estradiol, while progesterone in the second half of the cycle fell. Cycles without ovulation were far more common in the late transition than earlier"
          }
          <C n={2} />
          {"."}
        </P>
        <P>
          {
            "Read that again, because it surprises many women. The usual story is that estrogen drops at menopause, and it does, eventually. In the years before that, estradiol can be high and erratic. Meanwhile progesterone becomes less dependable. The lining gets a strong growth signal and a weak stabilizing signal. When it finally sheds, there is more of it, and it comes away unevenly. That is the mechanism behind the classic perimenopausal pattern: a skipped or late period, followed by one that is heavy, long, and clotted."
          }
        </P>
        <H3>{"The stages, so you can find yourself"}</H3>
        <P>
          {"Researchers use a system called STRAW+10 to describe reproductive aging"}
          <C n={25} />
          {". In everyday terms:"}
        </P>
        <Table
          head={["Stage", "What your cycle tends to do"]}
          rows={[
            [
              <>{"Late reproductive years"}</>,
              <>{"Periods still fairly regular, though flow and length may begin to shift"}</>,
            ],
            [
              <>{"Early menopausal transition"}</>,
              <>
                {"Cycle length swings by 7 days or more, repeatedly, from one cycle to the next"}
              </>,
            ],
            [
              <>{"Late menopausal transition"}</>,
              <>{"At least one gap of 60 days or more without a period"}</>,
            ],
            [
              <>{"Menopause"}</>,
              <>{"12 full months without a period, with no other explanation"}</>,
            ],
            [
              <>{"Postmenopause"}</>,
              <>{"Every year after that. Any bleeding now needs evaluation"}</>,
            ],
          ]}
        />
        <P>
          {
            "A 45 year old can be in any of the first three stages, and a small number are already past their final period. Age alone does not tell you which. Your calendar does."
          }
        </P>
        <H3>{"Why blood tests often do not settle it"}</H3>
        <P>
          {
            'Women frequently ask for a hormone panel to "prove" they are in perimenopause. In most women over 45 with typical changes, the diagnosis comes from the pattern, because follicle stimulating hormone and estradiol can swing widely from one week to the next'
          }
          <C n={2} />
          {
            ". A single normal result does not rule perimenopause out, and a single high result does not establish that your bleeding is hormonal. NICE advises against routinely measuring female hormones in the investigation of heavy menstrual bleeding"
          }
          <C n={8} />
          {
            ". The tests that matter for heavy bleeding look for anemia, iron stores, pregnancy, structural causes, and the health of the lining."
          }
        </P>
        <P>
          {
            "If you have noticed sleep disruption, night sweats, or new anxiety alongside the bleeding, our guide to "
          }
          <PL slug="hormonal-sleep-anxiety-women-michigan-wisconsin">
            {"hormonal sleep and anxiety"}
          </PL>
          {" and our guide to "}
          <PL slug="hot-flashes-night-sweats-women-michigan-wisconsin">
            {"hot flashes and night sweats"}
          </PL>
          {" explain that side of the transition. If these changes began years ago, "}
          <PL slug="perimenopause-in-your-30s-michigan-wisconsin">{"perimenopause in your 30s"}</PL>
          {" describes the earlier signs many women miss."}
        </P>
        <H3>{"What the Michigan data adds"}</H3>
        <P>
          {
            "The bleeding calendar study I mentioned at the start is the Study of Women's Health Across the Nation, often called SWAN, and southeastern Michigan was one of its sites"
          }
          <C n={1} />
          {
            ". It followed 1,320 midlife women from several ethnic backgrounds. Heavy bleeding lasting three or more days was linked with the stage of the transition, with fibroids, with hormone use, with ethnicity, and with higher body mass index"
          }
          <C n={1} />
          {
            ". Two lessons follow. The transition itself changes bleeding. And other things, several of them treatable, ride along with it."
          }
        </P>
      </section>
      <section id="your-pattern">
        <H2>{"What Your Bleeding Pattern May Be Telling You"}</H2>
        <P>
          {
            "The pattern is a clue, not a diagnosis. Here is how I think about the descriptions women actually use. Each one points toward certain possibilities, and none of them rules anything out."
          }
        </P>
        <H3>{'"My periods are flooding, with big clots"'}</H3>
        <P>
          {
            "Clots form when blood pools faster than the body's natural clot dissolving system can keep it liquid. They signal volume. Flooding with regular timing raises the question of fibroids, especially those that bulge into the cavity, adenomyosis, polyps, or a bleeding disorder. Flooding after a late period points toward a cycle without ovulation. Large clots with severe cramping that is worse than you have ever had deserve prompt attention."
          }
        </P>
        <H3>{'"My period lasts 10 days or more"'}</H3>
        <P>
          {"Prolonged bleeding was extremely common in the SWAN calendars during the transition"}
          <C n={1} />
          {
            ". Common does not mean it can be ignored. Long bleeding is a major route to iron deficiency, and it is also a pattern seen with polyps, fibroids, anovulation, and lining overgrowth."
          }
        </P>
        <H3>{'"I am getting my period twice a month"'}</H3>
        <P>
          {
            "Cycles often shorten in the early transition. A period every 21 days that is otherwise unchanged may simply reflect a shorter first half of the cycle. But what feels like two periods can also be one period plus bleeding between periods, which is a different problem and a stronger reason to look inside the uterus. Count from the first day of one full flow to the first day of the next, and write down anything in between separately."
          }
        </P>
        <H3>{'"I skip months, then bleed heavily"'}</H3>
        <P>
          {
            'This is the classic picture of irregular ovulation. It is also the pattern in which the lining can be exposed to estrogen for a long stretch without progesterone, which over time raises the risk of endometrial overgrowth. That is why this pattern should be discussed with a clinician rather than celebrated as periods "winding down."'
          }
        </P>
        <H3>{'"I spot between periods" or "I bleed after sex"'}</H3>
        <P>
          {
            "Bleeding between periods is less likely to be explained by hormones alone. In a systematic review of premenopausal women with abnormal bleeding, the risk of endometrial cancer was higher in those with bleeding between periods than in those with heavy periods only, although both risks were low"
          }
          <C n={26} />
          {
            ". Bleeding after sex also raises questions about the cervix, so you need an examination and up to date cervical screening."
          }
        </P>
        <H3>{'"My periods got heavier and much more painful"'}</H3>
        <P>
          {
            "Heavier flow plus new or worsening pain makes me think about adenomyosis and fibroids first, with endometriosis also possible. Pain that stops you from functioning is not something to normalize."
          }
        </P>
        <H3>{'"I am exhausted and my heart races around my period"'}</H3>
        <P>
          {
            "That combination suggests your iron stores, your hemoglobin, or both may be falling. Thyroid problems can cause similar symptoms and can also change your flow, so both are worth testing."
          }
        </P>
        <Fig
          src={img23}
          alt={
            "A Black woman in her mid 40s pausing in a workplace hallway to check a large tote bag with a spare cardigan over her arm"
          }
          caption={"The spare clothes in your bag are clinical information. Mention them."}
        />
      </section>
      <section id="why-dismissed">
        <H2>{"Why Heavy Periods Get Dismissed"}</H2>
        <P>
          {
            "I want to spend a moment on this, because many women reading have already tried to get help and left with nothing."
          }
        </P>
        <P>
          {
            'Heavy bleeding is private, it is hard to measure, and it happens a few days a month. You may schedule your visit on a good week and look perfectly well. Your routine blood work may not include ferritin, so your iron stores are never seen. And the sentence "it\'s probably perimenopause" is often true, which makes it an easy place to stop.'
          }
        </P>
        <P>
          {
            "The cost of stopping there is real. An analysis of national survey data found that women who described their flow as heavy were less likely to be working than women with lighter or normal flow, with an estimated work loss of about 1,692 dollars per woman per year in the dollars of that era"
          }
          <C n={27} />
          {
            ". That number does not count the missed hikes, the avoided intimacy, or the quiet anxiety of wondering whether something is wrong."
          }
        </P>
        <P>
          {
            "You are entitled to a clear answer to three questions before you leave a visit: What do you think is causing this? How will we rule out the things we should not miss? What can we do about it now, while we find out? If a clinician cannot answer those yet, ask what the plan is for getting the answers."
          }
        </P>
        <Fig
          src={img14}
          alt={
            "Two friends in their mid 40s talking over coffee in a bright Traverse City cafe, one confiding and the other listening"
          }
          caption={
            "Many women learn a friend has been dealing with the same thing only after one of them says it out loud."
          }
        />
      </section>
      <section id="the-nine-causes">
        <H2>{"The Nine Causes Your Clinician Is Sorting Through"}</H2>
        <P>
          {
            "In 2011, FIGO introduced a classification for the causes of abnormal uterine bleeding in women of reproductive age, and revised it in 2018"
          }
          <C n={[6, 7]} />
          {". It goes by the acronym PALM-COEIN. ACOG uses it as well"}
          <C n={19} />
          {
            ". You do not need to memorize it. It is useful because it shows you everything a complete evaluation should at least consider, and it reminds everyone that you can have more than one cause at once."
          }
        </P>
        <Table
          head={["Letter", "Cause", "In everyday words", "How it is usually found"]}
          rows={[
            [
              <>{"P"}</>,
              <>{"Polyp"}</>,
              <>{"A soft overgrowth of the lining that hangs into the cavity"}</>,
              <>{"Ultrasound, saline ultrasound, hysteroscopy"}</>,
            ],
            [
              <>{"A"}</>,
              <>{"Adenomyosis"}</>,
              <>{"Lining type tissue growing within the muscle wall of the uterus"}</>,
              <>{"Ultrasound or MRI"}</>,
            ],
            [
              <>{"L"}</>,
              <>{"Leiomyoma"}</>,
              <>{"Fibroids, which are benign muscle growths"}</>,
              <>{"Exam, ultrasound, MRI"}</>,
            ],
            [
              <>{"M"}</>,
              <>{"Malignancy and hyperplasia"}</>,
              <>{"Precancer or cancer of the uterus or related tissue"}</>,
              <>{"Tissue sample"}</>,
            ],
            [
              <>{"C"}</>,
              <>{"Coagulopathy"}</>,
              <>{"A problem with blood clotting"}</>,
              <>{"History and blood tests"}</>,
            ],
            [
              <>{"O"}</>,
              <>{"Ovulatory dysfunction"}</>,
              <>
                {
                  "Irregular or absent ovulation, including perimenopause, thyroid disease, and PCOS"
                }
              </>,
              <>{"Cycle history and selected blood tests"}</>,
            ],
            [
              <>{"E"}</>,
              <>{"Endometrial"}</>,
              <>{"A problem in how the lining itself controls bleeding"}</>,
              <>{"Diagnosed after other causes are excluded"}</>,
            ],
            [
              <>{"I"}</>,
              <>{"Iatrogenic"}</>,
              <>{"Caused by a medicine or device"}</>,
              <>{"Medication and device review"}</>,
            ],
            [
              <>{"N"}</>,
              <>{"Not otherwise classified"}</>,
              <>{"Rarer causes"}</>,
              <>{"Case by case"}</>,
            ],
          ]}
        />
        <P>
          {
            'The first four, PALM, are structural. You can see them on imaging or under a microscope. The last five, COEIN, are not visible on a scan. This is why a "normal ultrasound" is the middle of the evaluation and not the end of it.'
          }
        </P>
        <P>
          {"The sections that follow walk through the causes most relevant to a woman around 45."}
        </P>
      </section>
      <section id="fibroids">
        <H2>{"Fibroids: The Most Common Structural Cause"}</H2>
        <P>
          {
            "Fibroids, also called leiomyomas or myomas, are noncancerous growths of the muscle of the uterus. They can be as small as a seed or larger than a grapefruit, and many women have several."
          }
        </P>
        <H3>{"How common they are"}</H3>
        <P>
          {
            "Very. In a study that screened women aged 35 to 49 with ultrasound whether or not they had symptoms, the estimated cumulative incidence of fibroids by age 50 was more than 80 percent among Black women and nearly 70 percent among white women"
          }
          <C n={3} />
          {". Black women also tended to develop them at younger ages"}
          <C n={3} />
          {
            ". Most women with fibroids have no idea they have them. The question is never simply whether a fibroid is present, but whether it is the reason you are bleeding."
          }
        </P>
        <H3>{"Why location matters more than size"}</H3>
        <P>{"Fibroids are described by where they sit:"}</P>
        <UL>
          <li>
            {
              "Submucosal fibroids bulge into the cavity of the uterus. Even small ones can cause heavy bleeding."
            }
          </li>
          <li>
            {
              "Intramural fibroids sit within the muscle wall. Larger ones can stretch the cavity and increase bleeding."
            }
          </li>
          <li>
            {
              "Subserosal fibroids grow outward from the surface. They more often cause pressure than bleeding."
            }
          </li>
        </UL>
        <P>
          {
            "A large fibroid on the outer surface may do nothing to your period, while a marble sized one inside the cavity can cause flooding. If you are told you have fibroids, ask: Where are they? Do any of them distort the cavity? How big are the largest? Those answers determine which treatments can work."
          }
        </P>
        <H3>{"Symptoms beyond bleeding"}</H3>
        <UL>
          <li>{"Pelvic pressure or a feeling of fullness."}</li>
          <li>{"Needing to urinate often, or difficulty emptying your bladder."}</li>
          <li>{"Constipation or rectal pressure."}</li>
          <li>{"Low back ache."}</li>
          <li>{"Pain with deep penetration."}</li>
          <li>
            {
              "A lower belly that looks or feels larger, which is easy to mistake for midlife weight gain."
            }
          </li>
        </UL>
        <H3>{"What happens to fibroids after menopause"}</H3>
        <P>
          {
            "Fibroids are sensitive to ovarian hormones, and they usually shrink after menopause. That is a fair reason to choose a gentle, temporary approach if you appear close to your final period and your symptoms are manageable. It is not a reason to endure severe anemia for what could be several more years. Nobody can tell you the date of your final period in advance."
          }
        </P>
        <H3>{"Can a fibroid be cancer?"}</H3>
        <P>
          {
            "Fibroids do not commonly turn into cancer. A rare cancer called uterine sarcoma can look like a fibroid, and there is no reliable way to tell them apart with certainty before surgery. The Food and Drug Administration points out that the chance of an unsuspected cancer rises with age, particularly over 50, which affects how fibroids should be removed. I explain that in the section on procedures"
          }
          <C n={28} />
          {". A fibroid that grows quickly, or grows at all after menopause, needs prompt review."}
        </P>
        <H3>{"Why Black women in our region should push for answers"}</H3>
        <P>
          {
            "Because fibroids tend to start earlier and be more common among Black women, the years of heavy bleeding can be longer and the anemia more entrenched"
          }
          <C n={3} />
          {
            ". If you are a Black woman in Detroit, Flint, Saginaw, Grand Rapids, Milwaukee, Racine, or anywhere else in our two states, and you have been told your heavy periods are just how your family is, ask for imaging, a blood count, a ferritin, and a discussion of every treatment option, including those that keep your uterus."
          }
        </P>
      </section>
      <section id="adenomyosis">
        <H2>{"Adenomyosis: The Cause That Was Long Missed"}</H2>
        <P>
          {
            "In adenomyosis, tissue resembling the uterine lining grows within the muscle wall of the uterus. The wall can become thickened, tender, and less able to clamp down on blood vessels during a period."
          }
        </P>
        <P>
          {
            "For many years, adenomyosis was diagnosed mainly by a pathologist after hysterectomy, and it was thought of as a condition of women in their 40s who had had children. Better ultrasound and magnetic resonance imaging now allow it to be identified without surgery, and it is recognized across a wider age range"
          }
          <C n={4} />
          {
            ". A recent systematic review reported that adenomyosis is found in a substantial share of women who are being seen for gynecologic symptoms, although estimates vary widely depending on how it is defined"
          }
          <C n={29} />
          {"."}
        </P>
        <H3>{"What it tends to feel like"}</H3>
        <UL>
          <li>{"Periods that are heavy and often long."}</li>
          <li>
            {"Cramping that has worsened over time, sometimes starting days before bleeding."}
          </li>
          <li>{'A dull, heavy, "bruised" feeling in the pelvis.'}</li>
          <li>{"Pain with deep intercourse."}</li>
          <li>{"A uterus that feels enlarged and tender on examination."}</li>
        </UL>
        <P>
          {"Some women with adenomyosis have no symptoms at all"}
          <C n={4} />
          {
            ". It also commonly coexists with fibroids and endometriosis, which is one reason a woman treated for one of them may continue to hurt or bleed"
          }
          <C n={4} />
          {"."}
        </P>
        <H3>{"Getting it diagnosed"}</H3>
        <P>
          {
            "Ultrasound can suggest adenomyosis when the person reading it looks for specific features. An international group has refined these ultrasound definitions so that different examiners describe them more consistently"
          }
          <C n={30} />
          {
            '. If your report says "normal" but your symptoms fit, it is reasonable to ask whether adenomyosis was specifically assessed, or whether magnetic resonance imaging would add information.'
          }
        </P>
        <H3>{"Treatment in brief"}</H3>
        <P>
          {
            "Canadian guidance lists several options, including anti-inflammatory medicines, tranexamic acid, combined oral contraceptives, the levonorgestrel IUD, other progestins, hormone suppressing medicines, uterine artery embolization, ablation, and hysterectomy"
          }
          <C n={31} />
          {
            ". NICE names the levonorgestrel IUD as a first treatment to consider when adenomyosis is suspected or diagnosed"
          }
          <C n={8} />
          {
            ". Hysterectomy is the only treatment that removes the problem entirely. Endometrial ablation treats the lining and not the muscle wall, so discuss carefully whether it is likely to help if adenomyosis is the main issue."
          }
        </P>
      </section>
      <section id="polyps">
        <H2>{"Endometrial Polyps"}</H2>
        <P>
          {
            "A polyp is a small, usually soft, overgrowth of the lining that hangs into the uterine cavity on a stalk or a broad base. Polyps become more common with age"
          }
          <C n={5} />
          {
            ". They classically cause bleeding between periods and after sex, but they can also make periods heavier or longer."
          }
        </P>
        <P>
          {
            "Most polyps are benign. Cancer within a polyp is uncommon, and the risk rises with age and with bleeding after menopause"
          }
          <C n={5} />
          {
            ". Some small polyps regress on their own, particularly those under about 10 millimeters"
          }
          <C n={5} />
          {
            ". When a polyp is causing symptoms, the usual treatment is to remove it under direct vision using a hysteroscope, a thin camera passed through the cervix. Blind scraping is not recommended when guided removal is available, because it can miss the polyp or remove only part of it"
          }
          <C n={5} />
          {"."}
        </P>
        <P>
          {
            "Polyps are a good example of why the type of imaging matters. A standard ultrasound may show only a thickened lining. A saline infusion ultrasound, in which a small amount of sterile fluid gently opens the cavity, or a hysteroscopy, can show the polyp itself. In one study of premenopausal women with abnormal bleeding, hysteroscopy and saline ultrasound were both more accurate than standard transvaginal ultrasound for finding problems inside the cavity"
          }
          <C n={11} />
          {"."}
        </P>
      </section>
      <section id="ovulatory-dysfunction">
        <H2>{"When Ovulation Becomes Irregular"}</H2>
        <P>
          {
            "If structural causes are ruled out and your cycles have become unpredictable, ovulatory dysfunction is the likely explanation. At 45, the usual reason is the menopausal transition. It is not the only one."
          }
        </P>
        <H3>{"The perimenopausal version"}</H3>
        <P>
          {
            "As described earlier, cycles without ovulation become more frequent as you move through the transition"
          }
          <C n={2} />
          {
            ". Estrogen builds the lining and progesterone does not arrive to organize it. You may see a long gap followed by heavy flow, prolonged spotting, or a run of normal periods mixed with chaotic ones. The unpredictability itself is what wears many women down."
          }
        </P>
        <H3>{"Polycystic ovary syndrome"}</H3>
        <P>
          {
            "Polycystic ovary syndrome, or PCOS, is a lifelong condition involving irregular ovulation, higher androgen levels, and often insulin resistance. In 2026 an international effort renamed it polyendocrine metabolic ovarian syndrome, or PMOS, to better describe what it is"
          }
          <C n={32} />
          {
            ". You will see both names for a while. It does not disappear at 45. A woman with a long history of irregular periods, acne, or excess hair growth may have spent decades with a lining that was rarely exposed to adequate progesterone. That history raises the importance of checking the lining now. Our guide to "
          }
          <PL slug="pcos-weight-resistance-women-30s-michigan-wisconsin">
            {"PCOS and weight resistance"}
          </PL>
          {" explains the condition and its testing."}
        </P>
        <H3>{"Weight, insulin, and estrogen"}</H3>
        <P>
          {
            "Fat tissue converts other hormones into estrogen. In women carrying more body fat, the lining can receive more estrogen stimulation, especially when ovulation is irregular. Higher body mass index was associated with heavy bleeding in the SWAN calendars"
          }
          <C n={1} />
          {
            ". This is not a moral failing, and it is not a reason to delay evaluation until you lose weight. It is a reason to be sure the lining has been assessed. If weight and blood sugar are part of your picture, our guide to "
          }
          <PL slug="menopause-weight-gain-michigan-wisconsin">{"menopause weight gain"}</PL>
          {" and our "}
          <PL slug="the-ultimate-guide-to-hormones-and-weight-resistance-over-40">
            {"hormones and weight resistance guide"}
          </PL>
          {" go into detail."}
        </P>
        <H3>{"Stress, under eating, and intense training"}</H3>
        <P>
          {
            "Major stress, illness, large weight changes, and very heavy exercise can all disrupt ovulation. At 45 they often stack on top of the transition rather than replacing it as the explanation. I mention them because they are worth addressing, not because they should be used to close the case. Our "
          }
          <PL slug="cortisol-hpa-axis-burnout-michigan-wisconsin-women">
            {"cortisol and burnout guide"}
          </PL>
          {" explains what stress can and cannot account for."}
        </P>
        <H3>{'A word about "estrogen dominance"'}</H3>
        <P>
          {
            'You will see this phrase everywhere. It is not a formal diagnosis. It is shorthand for a real situation, which is estrogen acting on the lining without enough progesterone to balance it. The useful version of the idea leads to a clinician who checks your lining and discusses progestogen treatment. The unhelpful version leads to a shelf of "hormone balancing" supplements while you continue to lose iron every month. If someone offers you the second version, keep looking.'
          }
        </P>
      </section>
      <section id="hyperplasia-and-cancer">
        <H2>{"Precancer and Cancer: The Causes You Cannot Afford to Miss"}</H2>
        <P>
          {
            "This section is not here to frighten you. Most women with heavy periods at 45 do not have cancer. It is here because endometrial cancer and its precursor are very treatable when found early, and because a missed diagnosis is the one outcome I most want to prevent."
          }
        </P>
        <H3>{"What hyperplasia is"}</H3>
        <P>
          {
            "Endometrial hyperplasia is an overgrowth of the lining, usually driven by estrogen without enough progesterone. Some forms rarely progress. A form with abnormal cells, called atypical hyperplasia or endometrial intraepithelial neoplasia, carries a significant risk of cancer and may already coexist with it."
          }
        </P>
        <H3>{"How likely is it?"}</H3>
        <P>
          {
            "A systematic review pooling data from premenopausal women with abnormal bleeding found endometrial cancer in about 0.33 percent, and cancer or atypical hyperplasia in about 1.31 percent"
          }
          <C n={26} />
          {
            ". Among women whose complaint was heavy bleeding, the cancer risk was about 0.11 percent, compared with about 0.52 percent for those with bleeding between periods"
          }
          <C n={26} />
          {
            ". Those are reassuring numbers. They are averages, and your own risk factors move you up or down."
          }
        </P>
        <H3>{"Factors that raise the concern"}</H3>
        <UL>
          <li>{"Age 45 or older with a new abnormal bleeding pattern."}</li>
          <li>{"Higher body weight."}</li>
          <li>{"Long stretches without periods, or a history of PCOS."}</li>
          <li>{"Diabetes or insulin resistance."}</li>
          <li>{"Never having been pregnant."}</li>
          <li>{"Tamoxifen use."}</li>
          <li>{"Estrogen taken without adequate progestogen when you have a uterus."}</li>
          <li>
            {
              "A personal or family history suggesting Lynch syndrome, an inherited condition linked with colon and uterine cancers."
            }
          </li>
          <li>{"Bleeding that continues despite treatment."}</li>
        </UL>
        <P>
          {
            "If several of these apply to you, say so plainly at your visit. If colon or uterine cancer runs in your family, ask about genetic counseling."
          }
        </P>
        <H3>{"When a tissue sample is advised"}</H3>
        <P>
          {
            "ACOG's bulletin on diagnosing abnormal bleeding supports endometrial sampling as a first step for women 45 and older with abnormal uterine bleeding, and for younger women with risk factors, persistent bleeding, or failed medical treatment"
          }
          <C n={12} />
          {
            ". NICE takes a more targeted approach, recommending biopsy for women with factors such as persistent bleeding between periods, irregular bleeding, infrequent heavy bleeding with obesity or PCOS, tamoxifen use, or treatment that has not worked"
          }
          <C n={8} />
          {
            ". The two approaches differ in emphasis. Both agree that a woman of your age with irregular or persistent bleeding should have the question asked and answered."
          }
        </P>
        <Cta
          heading={"Has anyone assessed your lining?"}
          body={
            "If you are 45 or older with heavy or irregular bleeding and nobody has discussed an endometrial biopsy or explained why you do not need one, ask. We can help Michigan and Wisconsin women prepare that conversation and arrange the right referral."
          }
        />
      </section>
      <section id="bleeding-disorders">
        <H2>{"Bleeding Disorders: Often Missed for Decades"}</H2>
        <P>
          {
            "Some women have bled heavily since their very first period. They assumed it was normal. At 45, when hormonal changes pile on top, the bleeding becomes unmanageable, and only then does anyone ask whether their blood clots properly."
          }
        </P>
        <H3>{"Von Willebrand disease"}</H3>
        <P>
          {
            "Von Willebrand disease is the most common inherited bleeding disorder. Von Willebrand factor helps platelets stick to damaged blood vessels, and without enough of it, bleeding lasts longer. A systematic review of women with heavy menstrual bleeding found von Willebrand disease in about 13 percent overall, and about 10 percent in the North American studies"
          }
          <C n={33} />
          {
            ". Those figures came largely from specialist clinic settings, so the rate among all women with heavy periods is likely lower. Still, it is far from rare, and it is treatable."
          }
        </P>
        <H3>{"Questions that suggest testing"}</H3>
        <P>{"Ask yourself:"}</P>
        <UL>
          <li>{"Have your periods been heavy since you were a teenager?"}</li>
          <li>{"Did you bleed heavily after childbirth, surgery, or dental work?"}</li>
          <li>{"Do you bruise easily or get large bruises without remembering an injury?"}</li>
          <li>{"Do you have frequent or prolonged nosebleeds, or gums that bleed readily?"}</li>
          <li>
            {"Has a relative been diagnosed with a bleeding disorder, or had similar bleeding?"}
          </li>
          <li>{"Have you been low in iron over and over again?"}</li>
        </UL>
        <P>
          {
            "NICE recommends testing for coagulation disorders in women who have had heavy bleeding since their periods began and who have a personal or family history suggesting a bleeding problem"
          }
          <C n={8} />
          {
            ". The international von Willebrand guidelines address diagnosis and management, including the management of heavy menstrual bleeding"
          }
          <C n={34} />
          {
            ". A normal basic clotting screen does not rule out von Willebrand disease, which needs specific tests, often ordered or interpreted by a hematologist"
          }
          <C n={35} />
          {"."}
        </P>
        <H3>{"Why it matters even now"}</H3>
        <P>
          {
            "Knowing you have a bleeding disorder changes how surgery, biopsy, childbirth for your daughters, and certain medicines should be handled. It also helps your relatives. One diagnosis at 45 can explain a whole family's history."
          }
        </P>
      </section>
      <section id="medications-and-devices">
        <H2>{"Medicines, Devices, and Other Things That Change Flow"}</H2>
        <P>
          {
            'The "I" in PALM-COEIN stands for iatrogenic, meaning caused by medical treatment. It is often the easiest cause to find and the most often forgotten.'
          }
        </P>
        <H3>{"Blood thinners"}</H3>
        <P>
          {
            "Anticoagulants frequently increase menstrual bleeding. In one study of reproductive age women newly prescribed an oral anticoagulant, about a third needed treatment for heavy periods within six months, and rivaroxaban was associated with more of this than other agents"
          }
          <C n={36} />
          {
            ". A later meta-analysis also found higher odds of heavy bleeding with rivaroxaban than with apixaban"
          }
          <C n={37} />
          {
            ". The prescribing information for rivaroxaban advises assessing the risk of uterine bleeding in women of reproductive potential"
          }
          <C n={38} />
          {"."}
        </P>
        <P>
          {
            "Never stop a blood thinner on your own. A clot can kill you. Tell the prescriber about your periods. There are ways to manage the bleeding, and sometimes a different agent or dose is appropriate, but that decision belongs to the person who knows why you take it."
          }
        </P>
        <H3>{"The copper IUD"}</H3>
        <P>
          {
            "The copper IUD is excellent contraception with no hormones, and it can make periods heavier and longer, with spotting between them. That is stated in its labeling, and menstrual changes are a leading reason women have it removed"
          }
          <C n={39} />
          {
            ". A woman who did well with a copper IUD at 35 may find that perimenopause changes the math at 45."
          }
        </P>
        <H3>{"Hormonal contraception and hormone therapy"}</H3>
        <P>
          {
            "Starting, stopping, or missing hormonal contraception can change bleeding. Hormone therapy for menopausal symptoms can cause irregular bleeding, particularly early on. Both deserve their own discussion, and I return to hormone therapy later."
          }
        </P>
        <H3>{"GLP-1 medicines and your birth control"}</H3>
        <P>
          {
            "This is newer and important. The prescribing information for tirzepatide, sold as Zepbound and Mounjaro, warns that it can reduce the effectiveness of oral hormonal contraceptives because it slows stomach emptying. It advises switching to a non-oral method or adding a barrier method for four weeks after starting and for four weeks after each dose increase"
          }
          <C n={40} />
          {
            ". If you take the pill to control your periods and prevent pregnancy, tell whoever prescribes your weight medicine. Our guides to "
          }
          <PL slug="ozempic-not-working-michigan-wisconsin-women">
            {"why weight loss stalls on GLP-1 medicines"}
          </PL>
          {" and our "}
          <SL to="/glp-1-metabolic-support">{"metabolic support page"}</SL>
          {" cover the broader picture."}
        </P>
        <H3>{"Other items to list"}</H3>
        <P>
          {
            "Bring every prescription, over the counter medicine, and supplement to your visit. Aspirin and some herbal products can affect bleeding. Some psychiatric medicines can raise prolactin and disturb ovulation. Your pharmacist can review the list with you at no charge in most cases."
          }
        </P>
        <Fig
          src={img11}
          alt={
            "A woman in her mid 40s talking with a pharmacist at a small town Michigan pharmacy counter"
          }
          caption={
            "A pharmacist can check whether a medicine or supplement could be adding to your bleeding."
          }
        />
      </section>
      <section id="thyroid-and-medical-causes">
        <H2>{"Thyroid Disease and Other Medical Causes"}</H2>
        <H3>{"The thyroid"}</H3>
        <P>
          {
            "The thyroid influences ovulation and clotting. In one clinic study of newly diagnosed thyroid disorders, heavy periods were reported by 33 percent of women with overt hypothyroidism compared with 6 percent of women without thyroid disease"
          }
          <C n={41} />
          {
            ". An underactive thyroid can also bring fatigue, cold intolerance, constipation, dry skin, and hair thinning, a list that overlaps heavily with both perimenopause and iron deficiency."
          }
        </P>
        <P>
          {
            "NICE advises thyroid testing when a woman with heavy bleeding has other signs or symptoms of thyroid disease, not as a routine test for everyone"
          }
          <C n={8} />
          {". In practice, many women at 45 have at least one such symptom. Our guide to "}
          <PL slug="normal-tsh-hypothyroid-symptoms-michigan-wisconsin">
            {"normal TSH and hypothyroid symptoms"}
          </PL>
          {" and our "}
          <SL to="/thyroid-care">{"thyroid care page"}</SL>
          {" explain what testing can and cannot show."}
        </P>
        <H3>{"Liver and kidney disease, platelet problems"}</H3>
        <P>
          {
            "Advanced liver or kidney disease and low platelet counts can all increase bleeding. A complete blood count and basic chemistry panel help screen for these."
          }
        </P>
        <H3>{"High prolactin"}</H3>
        <P>
          {
            "A raised level of prolactin, the hormone associated with breast milk, can disrupt ovulation. It more often causes missed or light periods, but it belongs on the list when cycles are irregular, especially with nipple discharge or new headaches."
          }
        </P>
        <H3>{"Pelvic infection"}</H3>
        <P>
          {
            "Infection of the uterus can cause irregular bleeding, pain, discharge, or fever. Testing for sexually transmitted infections is appropriate at any age if you have a new partner or symptoms."
          }
        </P>
        <H3>{"The endometrial category"}</H3>
        <P>
          {
            "Some women have regular ovulatory cycles, a normal uterus, normal clotting, and still bleed heavily. The likely explanation is in how the lining itself controls blood vessels and clot breakdown. It is diagnosed after other causes have been excluded"
          }
          <C n={6} />
          {
            ". The treatments that work for it, such as the levonorgestrel IUD, tranexamic acid, and anti-inflammatory medicines, are well studied"
          }
          <C n={14} />
          {"."}
        </P>
      </section>
      <section id="iron-deficiency">
        <H2>{"Iron Deficiency: The Part That Makes You Feel Like a Different Person"}</H2>
        <P>
          {
            "If I could change one thing about how heavy periods are handled, it would be this: every woman who reports heavy bleeding would have her iron stores checked, not only her blood count."
          }
        </P>
        <H3>{"How heavy periods drain iron"}</H3>
        <P>
          {
            "Iron is carried in red blood cells. When you lose blood, you lose iron. Your body can absorb only a limited amount from food each day. When monthly losses outrun intake, stores fall first, and hemoglobin falls later. A review in the Journal of the American Medical Association estimates that in high income countries, about 38 percent of nonpregnant women of reproductive age have iron deficiency without anemia, and about 13 percent have iron deficiency anemia"
          }
          <C n={10} />
          {". Menstrual bleeding is one of the leading causes"}
          <C n={10} />
          {"."}
        </P>
        <H3>{"Symptoms you may have blamed on something else"}</H3>
        <UL>
          <li>{"Fatigue that sleep does not fix."}</li>
          <li>{"Breathlessness on stairs or during a walk that used to be easy."}</li>
          <li>{"A racing or pounding heart."}</li>
          <li>{"Headaches and lightheadedness."}</li>
          <li>{"Trouble concentrating, often described as brain fog."}</li>
          <li>{"Irritability and low mood."}</li>
          <li>{"Restless legs at night."}</li>
          <li>{"Craving ice or other non-food substances."}</li>
          <li>{"Hair shedding."}</li>
          <li>{"Feeling cold."}</li>
        </UL>
        <P>
          {
            "The same review notes restless legs in roughly a third or more of people with iron deficiency and pica, the craving for non-food items such as ice, in 40 to 50 percent"
          }
          <C n={10} />
          {
            ". Many women I speak with do not connect the ice chewing to their periods until someone asks."
          }
        </P>
        <P>
          {"If memory and focus are what frighten you most, our guide to "}
          <PL slug="perimenopause-brain-fog-memory-michigan-wisconsin">
            {"perimenopausal brain fog"}
          </PL>
          {
            " covers that, but check your iron first. If your ponytail is shrinking, see our guide to "
          }
          <PL slug="hair-loss-women-35-to-55-michigan-wisconsin">
            {"hair loss in women 35 to 55"}
          </PL>
          {"."}
        </P>
        <H3>{'You can be iron deficient with a "normal" blood count'}</H3>
        <P>
          {
            "A complete blood count measures hemoglobin and red cells. Ferritin reflects iron in storage. You can have a normal hemoglobin and nearly empty stores. In July 2026, NICE withdrew an older recommendation against routine ferritin testing in women with heavy menstrual bleeding, concluding that it was not justified given the risk of iron deficiency"
          }
          <C n={42} />
          {"."}
        </P>
        <H3>{"What the ferritin number means"}</H3>
        <P>
          {
            "This is an area where laboratories and experts differ, so I want to be precise. Many lab reports flag ferritin as low only below about 15 nanograms per milliliter. The American Gastroenterological Association, addressing people with anemia, recommends using a cutoff of 45, which it found to be about 85 percent sensitive and 92 percent specific for iron deficiency. A cutoff of 15 was very specific but caught only about 59 percent of cases"
          }
          <C n={43} />
          {". Ferritin can also rise with inflammation and look falsely reassuring."}
        </P>
        <P>
          {
            "For women without anemia, the evidence includes a randomized trial of menstruating women with unexplained fatigue, ferritin below 50, and hemoglobin above 12. Fatigue fell by about 48 percent with iron and about 29 percent with placebo over 12 weeks"
          }
          <C n={44} />
          {
            ". For restless legs specifically, a sleep medicine guideline describes iron treatment when ferritin is 75 or lower or transferrin saturation is under 20 percent, noting that these thresholds rest on consensus"
          }
          <C n={45} />
          {"."}
        </P>
        <P>
          {
            'The practical message: if your ferritin is under about 45 or 50 and you feel unwell, do not accept "it\'s in range" without a discussion.'
          }
        </P>
        <H3>{"Where else is the blood going?"}</H3>
        <P>
          {
            "Heavy periods are a likely explanation for low iron, but they are not the only one, and they can coexist with others. The same gastroenterology guideline recommends evaluation of the digestive tract in many people with iron deficiency anemia, particularly men and postmenopausal women"
          }
          <C n={43} />
          {
            ". At 45 you are also at the age when colorectal cancer screening should be under way. Tell your clinician about black stools, blood in the stool, changes in bowel habits, stomach pain, long term use of anti-inflammatory drugs, celiac disease, or weight loss surgery."
          }
        </P>
        <H3>{"Taking iron so it actually works"}</H3>
        <P>{"Oral iron is the usual first step. A few details make a large difference:"}</P>
        <UL>
          <li>
            {
              "More is not always better. Studies in iron deficient women showed that a dose of iron raises a hormone called hepcidin, which blocks absorption of the next dose. Taking iron on alternate days, in a single morning dose, improved the fraction absorbed compared with daily or split dosing in those trials"
            }
            <C n={46} />
            {". Your clinician can tell you which schedule suits your level."}
          </li>
          <li>{"Take it apart from calcium, coffee, and tea, which reduce absorption."}</li>
          <li>{"Separate it from thyroid medication by several hours."}</li>
          <li>
            {
              "Constipation, nausea, and dark stools are common. Tell your clinician rather than quietly stopping."
            }
          </li>
          <li>
            {
              "Recheck ferritin and blood count, often after about 8 to 12 weeks, and continue long enough to refill stores, not just to correct hemoglobin."
            }
          </li>
        </UL>
        <P>
          {
            "Intravenous iron is used when tablets are not tolerated or not absorbed, when losses are too large to keep up with, or when iron needs to be restored quickly, for example before surgery. It is given under supervision."
          }
        </P>
        <P>
          {
            "Do not start high dose iron without testing. Iron overload is harmful, and some people have an inherited tendency to absorb too much."
          }
        </P>
        <Callout title={"Iron is necessary, and it is not enough"}>
          <P>
            {
              "Iron replaces what you have lost. It does not reduce the bleeding. If your plan is iron and waiting, you are refilling a bucket with a hole in it. Ask what will be done about the hole."
            }
          </P>
        </Callout>
        <Fig
          src={img05}
          alt={"Gloved hands of a laboratory technician placing blood collection tubes in a rack"}
          caption={
            "A complete blood count and a ferritin answer different questions. Ask for both."
          }
        />
        <Fig
          src={img08}
          alt={
            "An iron rich meal of lentil and spinach stew, sliced beef, pumpkin seeds, dried cherries, peppers, and oranges on a wooden table"
          }
          caption={
            "Food helps maintain iron, but it rarely refills empty stores while heavy bleeding continues."
          }
        />
      </section>
      <section id="pregnancy-and-contraception">
        <H2>{"Pregnancy and Contraception at 45"}</H2>
        <P>
          {
            "This section is short and non-negotiable. If you are still having periods, even irregular ones, you can still ovulate, and you can still become pregnant."
          }
        </P>
        <P>
          {
            "Fertility is low in the mid 40s, but pregnancies that do occur carry higher risks of miscarriage and complications"
          }
          <C n={18} />
          {
            ". A very heavy, late period can be an early pregnancy loss. Bleeding with one sided pain, shoulder pain, or faintness can signal an ectopic pregnancy, which is an emergency. A pregnancy test is a standard early step in evaluating abnormal bleeding."
          }
        </P>
        <P>
          {
            "Most medicines that reduce bleeding are not contraception. Tranexamic acid and anti-inflammatory drugs do nothing to prevent pregnancy. Cyclical progestogens at typical bleeding doses should not be relied on either. The hormone suppressing combinations used for fibroids require non-hormonal contraception while you take them"
          }
          <C n={47} />
          {"."}
        </P>
        <P>
          {
            "On the other hand, several options treat heavy bleeding and prevent pregnancy at the same time, including the levonorgestrel IUD and, for women who are good candidates, combined hormonal contraception. A review of contraception in perimenopause highlights these added benefits, along with the need to weigh clot and cardiovascular risks that rise with age"
          }
          <C n={18} />
          {". If you need both, say so. It narrows the choices in a helpful way."}
        </P>
      </section>
      <section id="the-evaluation">
        <H2>{"The Evaluation: What a Thorough Workup Looks Like"}</H2>
        <P>
          {
            "A good evaluation is not a long list of expensive tests. It is a careful history, a focused examination, a few blood tests, and imaging or tissue sampling chosen to answer specific questions."
          }
        </P>
        <H3>{"The history is the most valuable test"}</H3>
        <P>{"Expect, or offer, answers to these:"}</P>
        <UL>
          <li>{"When did the change start? What were your periods like at 25 and 35?"}</li>
          <li>{"How often, how long, how heavy, how predictable?"}</li>
          <li>{"Any bleeding between periods or after sex?"}</li>
          <li>{"Pain, pressure, bladder or bowel changes?"}</li>
          <li>{"Pregnancies, births, miscarriages, and whether you might be pregnant now?"}</li>
          <li>{"Contraception, hormones, blood thinners, weight medicines, supplements?"}</li>
          <li>{"Symptoms of anemia, thyroid disease, or a bleeding disorder?"}</li>
          <li>{"Family history of fibroids, bleeding disorders, colon or uterine cancer?"}</li>
          <li>{"When was your last cervical screening?"}</li>
          <li>
            {
              "What matters most to you: keeping your uterus, avoiding hormones, needing contraception, getting relief quickly?"
            }
          </li>
        </UL>
        <P>{"That last question is often skipped. It should shape everything that follows."}</P>
        <H3>{"The physical examination"}</H3>
        <P>
          {
            "A pelvic examination can detect an enlarged or irregular uterus, tenderness, and problems of the cervix or vagina that have nothing to do with the uterine lining. A visit by video can do a great deal, including history, planning, and ordering blood work, but it cannot replace a pelvic exam. If your story calls for one, you need to be seen in person."
          }
        </P>
        <Fig
          src={img04}
          alt={
            "A nurse practitioner listening attentively to a woman patient in a small Wisconsin clinic room"
          }
          caption={"The history comes first. It decides which tests are worth doing."}
        />
        <H3>{"Blood tests"}</H3>
        <Table
          head={["Test", "What it answers", "Who it is for"]}
          rows={[
            [
              <>{"Pregnancy test"}</>,
              <>{"Could this be pregnancy or pregnancy loss?"}</>,
              <>{"Anyone who could be pregnant"}</>,
            ],
            [
              <>{"Complete blood count"}</>,
              <>{"Are you anemic? Are platelets adequate?"}</>,
              <>{"Every woman with heavy bleeding"}</>,
            ],
            [
              <>{"Ferritin, often with iron and transferrin saturation"}</>,
              <>{"Are your iron stores depleted?"}</>,
              <>{"Strongly advised with heavy bleeding"}</>,
            ],
            [
              <>{"TSH, with free T4 and antibodies as indicated"}</>,
              <>{"Is thyroid disease contributing?"}</>,
              <>{"Symptoms or signs of thyroid disease"}</>,
            ],
            [
              <>{"Von Willebrand and coagulation tests"}</>,
              <>{"Is there a bleeding disorder?"}</>,
              <>{"Heavy since the first period, or suggestive history"}</>,
            ],
            [
              <>{"Prolactin"}</>,
              <>{"Is high prolactin disturbing ovulation?"}</>,
              <>{"Irregular or missed cycles with other clues"}</>,
            ],
            [
              <>{"Androgens, glucose, A1c"}</>,
              <>{"PCOS or insulin resistance?"}</>,
              <>{"Suggestive history"}</>,
            ],
            [
              <>{"FSH and estradiol"}</>,
              <>{"Limited value here"}</>,
              <>{"Not routine for heavy bleeding"}</>,
            ],
          ]}
        />
        <P>
          {
            "NICE recommends a full blood count for all women with heavy menstrual bleeding, testing for bleeding disorders when the history suggests it, thyroid testing when there are signs of thyroid disease, and no routine female hormone testing"
          }
          <C n={8} />
          {"."}
        </P>
        <H3>{"Cervical screening"}</H3>
        <P>
          {
            "A Pap or HPV test screens for cervical cancer. It does not check the lining of the uterus and it does not explain heavy periods. A recent normal Pap is good news about your cervix only. I say this because many women believe it cleared everything."
          }
        </P>
      </section>
      <section id="imaging-and-biopsy">
        <H2>{"Imaging, Biopsy, and Hysteroscopy"}</H2>
        <H3>{"Pelvic ultrasound"}</H3>
        <P>
          {
            "Ultrasound, usually with a probe in the vagina and sometimes across the abdomen, shows the size and shape of the uterus, fibroids, signs of adenomyosis, the thickness of the lining, and the ovaries. It is widely available, uses no radiation, and is often the first imaging test."
          }
        </P>
        <P>
          {
            "It has limits. Small polyps and fibroids inside the cavity can be hidden. Adenomyosis can be missed if not specifically looked for. And in a woman who is still cycling, the thickness of the lining changes through the month, so a single number is hard to interpret. It is often most informative shortly after a period ends. Ask your clinician when to schedule it."
          }
        </P>
        <H3>{"Saline infusion ultrasound"}</H3>
        <P>
          {
            "A small catheter passes sterile saline into the cavity during an ultrasound, separating the walls so that polyps and submucosal fibroids stand out. It takes a few extra minutes and can cause cramping."
          }
        </P>
        <H3>{"Hysteroscopy"}</H3>
        <P>
          {
            "A thin camera is passed through the cervix to look directly at the cavity. It can be done in an office for many women, and in an operating room when needed. Small polyps and some fibroids can be removed at the same time. NICE favors outpatient hysteroscopy when the history suggests submucosal fibroids, polyps, or a problem of the lining"
          }
          <C n={8} />
          {
            ". Ask about pain relief ahead of time. You are allowed to ask, and you are allowed to stop."
          }
        </P>
        <H3>{"Magnetic resonance imaging"}</H3>
        <P>
          {
            "MRI maps fibroids and adenomyosis in detail. It is most helpful when planning a procedure or when ultrasound is unclear."
          }
        </P>
        <H3>{"Endometrial biopsy"}</H3>
        <P>
          {
            "A thin flexible tube is passed through the cervix and a small sample of lining is drawn out. It takes a few minutes in the office. It commonly causes a sharp cramp. Some clinicians suggest an anti-inflammatory medicine beforehand if it is safe for you."
          }
        </P>
        <P>
          {
            "How reliable is it? A meta-analysis found that the Pipelle device detected endometrial cancer in about 91 percent of premenopausal women and 99.6 percent of postmenopausal women who had it, and it was also good, though less so, for atypical hyperplasia"
          }
          <C n={48} />
          {
            ". A sample can miss a problem that is confined to a polyp or a small area. That is why persistent bleeding after a normal biopsy is a reason to look again, usually with hysteroscopy."
          }
        </P>
        <H3>{'What to say if your ultrasound is "normal"'}</H3>
        <Quote>
          {
            '"I am still bleeding heavily. What have we ruled out, what have we not ruled out, and what is the next step?"'
          }
        </Quote>
        <P>
          {
            "A normal ultrasound leaves open small polyps, subtle adenomyosis, lining changes, bleeding disorders, thyroid disease, and ovulation problems. It is good news, and it is not the whole answer."
          }
        </P>
        <Fig
          src={img06}
          alt={
            "A sonographer performing a pelvic ultrasound on a woman in her 40s in a dim imaging room"
          }
          caption={
            "Ultrasound is a strong first look. It cannot answer every question about the cavity or the lining."
          }
        />
      </section>
      <section id="understanding-results">
        <H2>{"Understanding Your Results"}</H2>
        <P>
          {
            "Reports arrive in patient portals, often before anyone has explained them. Here is a plain translation of common phrases. Always confirm with your clinician, who knows the context."
          }
        </P>
        <Table
          head={["What the report says", "What it usually means", "A good follow up question"]}
          rows={[
            [
              <>{"Fibroid or leiomyoma, with a location"}</>,
              <>{"A benign muscle growth"}</>,
              <>{"Does it touch or distort the cavity?"}</>,
            ],
            [
              <>{"Heterogeneous or bulky uterus, asymmetric wall"}</>,
              <>{"Possible adenomyosis or fibroids"}</>,
              <>{"Was adenomyosis specifically assessed?"}</>,
            ],
            [
              <>{"Thickened endometrium"}</>,
              <>{"May be normal for the cycle day, or a polyp, hyperplasia, or other change"}</>,
              <>{"Does the timing explain it, or do I need a biopsy or hysteroscopy?"}</>,
            ],
            [
              <>{"Focal lesion or suspected polyp"}</>,
              <>{"Something inside the cavity"}</>,
              <>{"Should it be viewed and removed by hysteroscopy?"}</>,
            ],
            [
              <>{"Proliferative or secretory endometrium"}</>,
              <>{"Normal lining in one phase of the cycle"}</>,
              <>{"What explains my bleeding, then?"}</>,
            ],
            [
              <>{"Disordered proliferative endometrium"}</>,
              <>{"Often reflects irregular ovulation"}</>,
              <>{"Do I need a progestogen?"}</>,
            ],
            [
              <>{"Hyperplasia without atypia"}</>,
              <>{"Overgrowth with a low risk of progression"}</>,
              <>{"What treatment and repeat sampling do I need?"}</>,
            ],
            [
              <>{"Atypical hyperplasia or EIN"}</>,
              <>{"A precancer"}</>,
              <>{"When can I see a gynecologic specialist or oncologist?"}</>,
            ],
            [
              <>{"Insufficient sample"}</>,
              <>{"Not enough tissue to judge"}</>,
              <>{"Do we repeat or go to hysteroscopy?"}</>,
            ],
            [
              <>{"Ferritin in the low normal range"}</>,
              <>{"Stores may still be depleted"}</>,
              <>{"What target are we aiming for?"}</>,
            ],
          ]}
        />
        <P>
          {
            "Ask for copies of the actual reports, not only the summary message. If you change clinicians, or add a telehealth practice to your care, those reports save time and money."
          }
        </P>
        <Fig
          src={img19}
          alt={
            "A Black woman in her mid 40s reviewing printed pages with a pen at an office desk in Detroit"
          }
          caption={"Read your reports and write down the questions before the follow up visit."}
        />
      </section>
      <section id="choosing-a-treatment">
        <H2>{"Choosing a Treatment: Start With What You Want"}</H2>
        <P>
          {
            "There is no single best treatment for heavy periods. There is a best treatment for you, given the cause and your priorities. Before comparing options, answer these:"
          }
        </P>
        <UL>
          <li>{"Do you want to be able to become pregnant in the future?"}</li>
          <li>{"Do you need contraception now?"}</li>
          <li>{"Are you willing to use hormones? Is there a medical reason you should not?"}</li>
          <li>{"Is a device placed in the uterus acceptable to you?"}</li>
          <li>
            {
              "Do you want something you take only on bleeding days, or something that works all the time?"
            }
          </li>
          <li>{"How urgently do you need relief?"}</li>
          <li>{"How do you feel about surgery and recovery time?"}</li>
          <li>{"Is having no periods at all a benefit, or something that would bother you?"}</li>
          <li>
            {"How close do you think you are to menopause, recognizing that nobody knows exactly?"}
          </li>
        </UL>
        <H3>{"A map of the options"}</H3>
        <Table
          head={["If this describes you", "Options to discuss"]}
          rows={[
            [
              <>{"No structural cause found, want it effective and long lasting"}</>,
              <>{"Levonorgestrel IUD"}</>,
            ],
            [
              <>{"Want to avoid hormones and devices"}</>,
              <>{"Tranexamic acid, anti-inflammatory medicine, iron"}</>,
            ],
            [
              <>{"Irregular cycles without ovulation"}</>,
              <>{"Progestogen treatment, combined hormonal methods if safe, levonorgestrel IUD"}</>,
            ],
            [<>{"Need contraception too"}</>, <>{"Levonorgestrel IUD, some combined pills"}</>],
            [<>{"Polyp"}</>, <>{"Hysteroscopic removal"}</>],
            [<>{"Small fibroid inside the cavity"}</>, <>{"Hysteroscopic removal"}</>],
            [
              <>{"Larger or multiple fibroids"}</>,
              <>
                {
                  "Medicines for fibroids, embolization, radiofrequency ablation, myomectomy, hysterectomy"
                }
              </>,
            ],
            [
              <>{"Done with childbearing, medicine failed, normal cavity"}</>,
              <>{"Endometrial ablation or hysterectomy"}</>,
            ],
            [<>{"Atypical hyperplasia or cancer"}</>, <>{"Specialist care, usually surgery"}</>],
          ]}
        />
        <P>
          {
            "Treating while investigating is often reasonable. NICE allows medicines to be started while tests are arranged when the history does not suggest a serious problem"
          }
          <C n={8} />
          {
            ". Relief does not have to wait for the last result, as long as the workup still happens."
          }
        </P>
        <H3>{"How the evidence ranks the choices"}</H3>
        <P>
          {
            "A large Cochrane overview compared treatments for heavy menstrual bleeding using network meta-analysis. Among first line medical treatments, the levonorgestrel IUD ranked highly for reducing blood loss, with tranexamic acid and longer courses of oral progestogens also reducing bleeding. Among second line options, hysterectomy and endometrial ablation techniques produced large reductions in bleeding, each with different trade-offs"
          }
          <C n={14} />
          {
            ". The certainty of the evidence varied, and the best choice depends on the woman's age, plans, and preferences, which the authors state directly"
          }
          <C n={14} />
          {"."}
        </P>
      </section>
      <section id="non-hormonal-treatment">
        <H2>{"Non-Hormonal Medicines"}</H2>
        <H3>{"Tranexamic acid"}</H3>
        <P>
          {
            "Tranexamic acid slows the breakdown of clots, so the lining bleeds less. In the United States, the oral tablet is approved for cyclic heavy menstrual bleeding, taken as 1,300 milligrams three times a day for no more than five days during the period. The dose is reduced for kidney impairment"
          }
          <C n={15} />
          {"."}
        </P>
        <P>
          {
            "How well does it work? In a randomized trial of women with measured heavy bleeding, blood loss fell by about 40 percent with tranexamic acid compared with about 8 percent with placebo, with better work, social, and physical activity"
          }
          <C n={49} />
          {
            ". A Cochrane review of trials found it reduced loss by about 53 milliliters per cycle compared with placebo. Put another way, if 11 of 100 women would improve with no treatment, about 43 to 63 would improve with this type of medicine"
          }
          <C n={50} />
          {"."}
        </P>
        <P>
          {
            "Who should not take it? The labeling says it must not be used by women with a current clot, a history of clots, or an intrinsic risk of clotting, and not together with combined hormonal contraception"
          }
          <C n={15} />
          {
            ". A nationwide Danish study found that use was associated with about four times the risk of venous clots compared with non-use, while the absolute risk for any single five day course was very small"
          }
          <C n={51} />
          {
            ". Stop it and get care for leg swelling, chest pain, sudden breathlessness, sudden weakness, or any change in vision."
          }
        </P>
        <P>
          {
            "Tranexamic acid does not regulate your cycle, does not prevent pregnancy, and does not treat the lining. It reduces the flood. For many women that is exactly what they need."
          }
        </P>
        <H3>{"Anti-inflammatory medicines"}</H3>
        <P>
          {
            "Medicines such as ibuprofen, naproxen, and mefenamic acid lower prostaglandins, which are elevated in some women with heavy periods. They also help cramping. A Cochrane review found they reduce bleeding more than placebo, though less than tranexamic acid or the levonorgestrel IUD"
          }
          <C n={52} />
          {"."}
        </P>
        <P>
          {
            "They are not harmless. They carry boxed warnings about heart attack, stroke, and serious stomach bleeding"
          }
          <C n={53} />
          {
            ". Avoid them or ask first if you have kidney disease, ulcers, heart disease, uncontrolled blood pressure, a bleeding disorder, or take blood thinners. Do not stack two different ones."
          }
        </P>
        <H3>{'What about over the counter "period" supplements?'}</H3>
        <P>
          {
            "I have not found good evidence that any supplement reliably reduces heavy menstrual bleeding to the degree the treatments above do. Some herbs interact with medicines or affect clotting. Use supplements to correct a documented deficiency, not to replace an evaluation."
          }
        </P>
      </section>
      <section id="hormonal-treatment">
        <H2>{"Hormonal Treatments"}</H2>
        <P>
          {
            'Hormonal treatments work mostly by steadying or thinning the uterine lining. The word "hormone" makes many women in their 40s nervous, often because of what they heard about menopausal hormone therapy. These are different medicines, used differently, with their own benefits and risks. Judge each one on its own evidence.'
          }
        </P>
        <H3>{"The levonorgestrel IUD"}</H3>
        <P>
          {
            "This is a small T shaped device placed in the uterus that releases a progestogen directly onto the lining. Very little reaches the rest of the body compared with a pill."
          }
        </P>
        <P>
          {
            "In the United States, Mirena and Liletta are labeled to treat heavy menstrual bleeding for up to five years in women who choose an IUD for contraception, and each prevents pregnancy for up to eight years"
          }
          <C n={[54, 55]} />
          {"."}
        </P>
        <P>
          {
            "The evidence is strong. In the ECLIPSE trial, 571 women who saw primary care clinicians for heavy bleeding were randomly assigned to a levonorgestrel IUD or usual medical treatment. Both groups improved, but the IUD group improved significantly more on a measure of how bleeding affected practical, social, family, work, and emotional life. At two years, 64 percent were still using the IUD compared with 38 percent still using their assigned medical treatment"
          }
          <C n={13} />
          {
            ". NICE names it as the first treatment to consider when no cause is found, when fibroids are under 3 centimeters and do not distort the cavity, or when adenomyosis is suspected"
          }
          <C n={8} />
          {"."}
        </P>
        <P>{"What to expect:"}</P>
        <UL>
          <li>
            {
              "Irregular bleeding and spotting are common in the first three to six months. After that, the number of bleeding days usually falls, and some women stop bleeding altogether"
            }
            <C n={54} />
            {"."}
          </li>
          <li>
            {
              "Insertion causes cramping. Ask about pain control beforehand. Options exist and are not offered as often as they should be."
            }
          </li>
          <li>
            {
              "The device can be expelled, sometimes without your noticing. A cavity distorted by fibroids makes placement and retention harder."
            }
          </li>
          <li>
            {
              "Persistent or unexplained bleeding should be evaluated before insertion, so that a polyp or cancer is not missed"
            }
            <C n={54} />
            {"."}
          </li>
        </UL>
        <P>
          {
            "Judge it at six months, not six weeks. Many women who give up early would have done well."
          }
        </P>
        <H3>{"Oral progestogens"}</H3>
        <P>
          {
            "Progestogen tablets such as norethindrone acetate and medroxyprogesterone acetate supply the stabilizing signal that irregular ovulation fails to provide. Both are labeled for abnormal uterine bleeding due to hormonal imbalance when there is no structural cause such as fibroids or cancer"
          }
          <C n={[56, 57]} />
          {"."}
        </P>
        <P>
          {
            "The schedule matters. A Cochrane review of cyclical progestogens in ovulatory heavy bleeding found, on low quality evidence, that short courses in the second half of the cycle reduced bleeding less than other medical options such as tranexamic acid. Longer courses of about three weeks per cycle also reduced bleeding less than the levonorgestrel IUD or tranexamic acid"
          }
          <C n={58} />
          {
            ". In irregular, anovulatory bleeding, clinicians often use courses to organize the lining and produce a predictable withdrawal bleed."
          }
        </P>
        <P>
          {
            "Side effects can include bloating, breast tenderness, mood changes, and irregular spotting. The labeling lists situations where they should not be used, including certain clotting histories, some cancers, liver disease, and undiagnosed vaginal bleeding"
          }
          <C n={[56, 57]} />
          {"."}
        </P>
        <H3>{"Micronized progesterone"}</H3>
        <P>
          {
            'Many women ask about "body identical" or bioidentical progesterone. Oral micronized progesterone, sold as Prometrium, is labeled for use with estrogen after menopause to protect the lining and for absent periods, not specifically for heavy bleeding'
          }
          <C n={59} />
          {
            ". Some clinicians use it off label in perimenopause. If so, the plan should include what result you are looking for and when you will reconsider. It contains peanut oil and should not be used by people with peanut allergy"
          }
          <C n={59} />
          {
            ". Creams bought online do not protect the lining reliably and should not be used for bleeding. For the broader discussion of compounded products, see our "
          }
          <PL slug="bioidentical-hormone-therapy-guide-michigan-wisconsin">
            {"bioidentical hormone therapy guide"}
          </PL>
          {"."}
        </P>
        <H3>{"Combined hormonal contraception"}</H3>
        <P>
          {
            "Pills, the patch, and the vaginal ring provide both an estrogen and a progestogen. They can make bleeding lighter and more predictable and also prevent pregnancy. One pill containing estradiol valerate and dienogest, sold as Natazia, is specifically labeled for heavy menstrual bleeding without structural disease"
          }
          <C n={60} />
          {
            ". In pooled randomized trials, about 64 percent of women on it met the treatment success definition compared with 12 percent on placebo"
          }
          <C n={61} />
          {"."}
        </P>
        <P>
          {"The cautions are important at 45. Women over 35 who smoke must not use combined pills"}
          <C n={60} />
          {
            ". They are also generally not appropriate with a history of clots, stroke, heart disease, uncontrolled high blood pressure, certain migraines, breast cancer, or some liver disease. Body weight and other risk factors matter too. Screening your blood pressure and history is not optional."
          }
        </P>
        <H3>{"A note on acute bleeding"}</H3>
        <P>
          {
            "For a sudden severe episode, ACOG describes intravenous estrogen, high dose combined pill or progestin regimens, and tranexamic acid as medical options, followed by a longer term plan once the bleeding is controlled"
          }
          <C n={19} />
          {
            ". These high dose regimens are prescribed and monitored by a clinician. Do not try to recreate them with leftover pills."
          }
        </P>
        <Cta
          heading={"Want to talk through hormones without pressure?"}
          body={
            "We discuss hormonal and non-hormonal options with women in Michigan and Wisconsin and coordinate with gynecology when a device or procedure is the better path."
          }
        />
      </section>
      <section id="fibroid-medicines">
        <H2>{"Medicines Specifically for Fibroids"}</H2>
        <P>
          {
            "When fibroids are the cause, a newer class of medicines can be very effective. They block a brain signal called gonadotropin releasing hormone, which lowers the ovaries' hormone output. To protect bones and reduce hot flashes, the approved products include a small dose of estrogen and progestogen, often called add-back therapy."
          }
        </P>
        <H3>{"Relugolix combination therapy"}</H3>
        <P>
          {
            "In two phase 3 trials published in the New England Journal of Medicine, a once daily combination of relugolix, estradiol, and norethindrone acetate produced a treatment response in 73 and 71 percent of women, compared with 19 and 15 percent on placebo, with improvements in pain and anemia and similar bone density to placebo over the 24 weeks studied"
          }
          <C n={62} />
          {". It is sold as Myfembree"}
          <C n={47} />
          {"."}
        </P>
        <H3>{"Elagolix combination therapy"}</H3>
        <P>
          {
            "In two similar trials, elagolix with add-back therapy met the primary goal in 68.5 and 76.5 percent of women compared with about 9 and 10 percent on placebo. Hot flashes were more common than with placebo"
          }
          <C n={63} />
          {". It is sold as Oriahnn"}
          <C n={64} />
          {"."}
        </P>
        <H3>{"Linzagolix"}</H3>
        <P>
          {
            "Another medicine in this family, linzagolix, also reduced heavy bleeding from fibroids in phase 3 trials"
          }
          <C n={65} />
          {". Availability differs by country, so ask what is available here."}
        </P>
        <H3>{"The limits you need to know"}</H3>
        <P>
          {
            "The U.S. labels for Myfembree and Oriahnn carry boxed warnings about blood clots, stroke, and heart attack. They must not be used by women with a history of clots, women over 35 who smoke, or women with uncontrolled high blood pressure. Use is limited to 24 months because of bone loss that may not reverse"
          }
          <C n={[47, 64]} />
          {". They are not contraception, and they require non-hormonal birth control"}
          <C n={47} />
          {". Fibroid bleeding often returns after stopping."}
        </P>
        <P>
          {
            "They can be a bridge to menopause, a way to correct anemia before surgery, or a long trial before deciding on a procedure. Cost and prior authorization can be hurdles. Ask the office to check your coverage before you count on it."
          }
        </P>
      </section>
      <section id="uterus-sparing-procedures">
        <H2>{"Procedures That Keep Your Uterus"}</H2>
        <H3>{"Hysteroscopic removal of polyps and fibroids"}</H3>
        <P>
          {
            "When the problem is inside the cavity, removing it through the cervix, with no incisions, is often the most direct fix. It is usually a same day procedure with a short recovery. Larger or deeply embedded fibroids may need more than one session or a different approach."
          }
        </P>
        <H3>{"Endometrial ablation"}</H3>
        <P>
          {
            "Ablation destroys or removes the lining using heat, cold, radiofrequency energy, or other methods. Periods become much lighter for many women, and some stop."
          }
        </P>
        <P>{"Essential points:"}</P>
        <UL>
          <li>
            {
              "It is for women who are certain they do not want a future pregnancy. Pregnancy after ablation can be dangerous, so reliable contraception is still needed."
            }
          </li>
          <li>{"The lining must be checked for precancer and cancer beforehand."}</li>
          <li>{"Scarring afterward can make future evaluation of bleeding harder."}</li>
          <li>
            {
              "It does not remove the muscle wall, so it may help less when adenomyosis or large fibroids are the cause."
            }
          </li>
        </UL>
        <P>
          {
            "A Cochrane review comparing ablation or resection with hysterectomy found that hysterectomy was somewhat more likely to resolve the perception of heavy bleeding and that some women who had ablation needed further surgery. Women returned to normal activity sooner after ablation, and rates of serious adverse events may be similar"
          }
          <C n={16} />
          {". It is a fair trade for many women, as long as they know it is a trade."}
        </P>
        <H3>{"Uterine artery embolization"}</H3>
        <P>
          {
            "An interventional radiologist threads a catheter into the arteries feeding the uterus and injects tiny particles to cut the blood supply to fibroids, which then shrink. It requires no abdominal incision. Pain in the first days can be significant and is managed with a plan."
          }
        </P>
        <P>
          {
            "In the FEMME trial, 254 women with symptomatic fibroids who wanted to avoid hysterectomy were randomized to embolization or myomectomy. Both improved quality of life, and at two years scores favored myomectomy"
          }
          <C n={17} />
          {
            ". Embolization remains a reasonable option for many women, particularly those who prefer to avoid surgery."
          }
        </P>
        <H3>{"Radiofrequency ablation of fibroids"}</H3>
        <P>
          {
            "A probe delivers heat into each fibroid, guided by ultrasound, through the cervix or through small abdominal incisions. A 2025 systematic review found fibroid volume fell by about 46 percent at three months and 65 percent at twelve months, with reductions in abnormal bleeding and better quality of life. The studies varied and had differing risk of bias"
          }
          <C n={66} />
          {". It is not offered everywhere, so ask which centers in your state perform it."}
        </P>
        <H3>{"Myomectomy"}</H3>
        <P>
          {
            "Myomectomy removes fibroids and repairs the uterus. It can be done through the cervix, laparoscopically, robotically, or through an open incision, depending on size, number, and location. New fibroids can grow later, more often in younger women with multiple fibroids."
          }
        </P>
        <H3>{"A warning about morcellation"}</H3>
        <P>
          {
            "To remove a large fibroid or uterus through small incisions, surgeons sometimes cut it into pieces with a power device called a morcellator. If an unsuspected cancer is present, this can spread it. The FDA recommends power morcellation only in appropriately selected women and only with a containment system, and warns against using it in women over 50 having myomectomy or hysterectomy for fibroids"
          }
          <C n={28} />
          {
            ". If you are planning laparoscopic or robotic fibroid surgery at 45 or older, ask directly: will morcellation be used, and if so, how will it be contained?"
          }
        </P>
        <Fig
          src={img17}
          alt={"A calm, empty outpatient gynecology procedure room with daylight"}
          caption={
            "Many procedures for heavy bleeding are same day. Ask about pain control before you arrive."
          }
        />
      </section>
      <section id="hysterectomy">
        <H2>{"Hysterectomy: When It Is the Right Choice"}</H2>
        <P>
          {
            "Hysterectomy removes the uterus. It is the only treatment that guarantees no further periods, and for a woman who has tried other options or does not want them, it can be life changing in the best sense. It is also major surgery, with risks including bleeding, infection, injury to nearby organs, and blood clots, and a recovery measured in weeks."
          }
        </P>
        <H3>{"Uterus, cervix, ovaries: three separate decisions"}</H3>
        <P>{'The word "hysterectomy" does not tell you what is being removed. Ask about each:'}</P>
        <UL>
          <li>{"The uterus. Removed in every hysterectomy."}</li>
          <li>
            {
              "The cervix. Removed in a total hysterectomy, kept in a supracervical one. If it stays, you still need cervical screening."
            }
          </li>
          <li>
            {
              "The ovaries. Removing them is a separate procedure. Before natural menopause, removing both causes immediate menopause, with effects on bone, heart, mood, sleep, and sexual health. At 45, healthy ovaries are usually worth a serious discussion about keeping unless there is a specific reason to remove them."
            }
          </li>
          <li>
            {
              "The fallopian tubes. Surgeons often suggest removing them to lower ovarian cancer risk while leaving the ovaries."
            }
          </li>
        </UL>
        <H3>{"The route"}</H3>
        <P>
          {
            "Vaginal and laparoscopic approaches generally mean less pain and faster recovery than an open abdominal incision, when they are suitable. Ask your surgeon how often they perform the route they recommend."
          }
        </P>
        <H3>{"Questions before you decide"}</H3>
        <OL>
          <li>{"What is the diagnosis, and how confident are we?"}</li>
          <li>{"Which less invasive options fit my situation, and why or why not?"}</li>
          <li>{"Which organs will be removed and why?"}</li>
          <li>{"Which route, and what would make you change it during surgery?"}</li>
          <li>{"What are my personal risks?"}</li>
          <li>{"How long until I can drive, lift, work, and have sex?"}</li>
          <li>{"What happens if I wait six months?"}</li>
        </OL>
        <P>
          {
            "A second opinion is normal before elective surgery. A good surgeon will not be offended."
          }
        </P>
        <P>
          {"If surgery brings on menopause, or you are already near it, our guides to "}
          <PL slug="menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin">
            {"menopause after 50"}
          </PL>
          {" and "}
          <SL to="/perimenopause-menopause-care">{"perimenopause and menopause care"}</SL>
          {" explain what to watch afterward."}
        </P>
      </section>
      <section id="hormone-therapy-and-bleeding">
        <H2>{"Heavy Bleeding and Menopausal Hormone Therapy"}</H2>
        <P>
          {
            "Many women at 45 are dealing with heavy periods and hot flashes at the same time. The two problems interact, so the plan has to address both."
          }
        </P>
        <H3>{"Standard hormone therapy does not control perimenopausal periods"}</H3>
        <P>
          {
            "Menopausal hormone therapy uses doses much lower than contraception. It usually does not suppress your own ovulation, and it is not contraception. Adding estrogen to an unpredictable cycle can sometimes add to irregular bleeding."
          }
        </P>
        <H3>{"Estrogen needs a partner if you have a uterus"}</H3>
        <P>
          {
            "Estrogen on its own stimulates the lining and raises the risk of endometrial cancer. If you have a uterus, estrogen therapy needs adequate progestogen. When the FDA updated menopausal hormone therapy warnings, the endometrial cancer warning for estrogen alone was retained"
          }
          <C n={67} />
          {
            ". One common approach for a perimenopausal woman with heavy bleeding and vasomotor symptoms is a levonorgestrel IUD to handle the lining, with estrogen added for symptoms. Using the IUD to protect the lining during estrogen therapy is an off label use in the United States, so discuss it openly."
          }
        </P>
        <H3>{"Bleeding after you start"}</H3>
        <P>
          {
            "Some irregular bleeding can occur in the first months of hormone therapy. Heavy bleeding, bleeding that starts after months of stability, or bleeding that persists should be evaluated. Do not simply change the dose yourself."
          }
        </P>
        <H3>{"Read more"}</H3>
        <P>
          {"Our "}
          <SL to="/hormone-therapy">{"hormone therapy page"}</SL>
          {" describes how we evaluate it, and the "}
          <PL slug="bioidentical-hormone-therapy-guide-michigan-wisconsin">
            {"bioidentical hormone therapy guide"}
          </PL>
          {" goes through benefits, risks, and delivery methods."}
        </P>
      </section>
      <section id="lifestyle-and-supplements">
        <H2>{"Food, Movement, Sleep, and Supplements"}</H2>
        <P>
          {
            "I will be direct. Lifestyle changes will not remove a fibroid or a polyp, and no diet has been shown to stop heavy periods the way the treatments above can. What daily habits can do is protect your iron, support your metabolic health, and help you cope."
          }
        </P>
        <H3>{"Eating to support iron"}</H3>
        <UL>
          <li>
            {
              "Include heme iron sources several times a week if you eat meat: beef, venison, dark poultry, and seafood."
            }
          </li>
          <li>
            {
              "Include plant sources: lentils, beans, tofu, pumpkin seeds, spinach, and fortified cereals."
            }
          </li>
          <li>
            {"Pair plant iron with vitamin C from peppers, citrus, strawberries, or tomatoes."}
          </li>
          <li>
            {"Keep coffee and tea away from iron rich meals and iron tablets by an hour or more."}
          </li>
          <li>
            {
              "Eat enough protein and enough food overall. Chronic under eating disrupts hormones and leaves you short of nutrients."
            }
          </li>
        </UL>
        <P>
          {
            "Michigan and Wisconsin make some of this easy. Venison in the freezer, Great Lakes fish, dried tart cherries, winter squash, and dry beans are all practical through a long winter."
          }
        </P>
        <H3>{"Movement"}</H3>
        <P>
          {
            "Exercise does not worsen heavy periods for most women. Adjust intensity around your worst days and around how anemic you are. If you become breathless or dizzy with activity you used to manage, stop and get your blood count checked. Strength training supports bone, muscle, and insulin sensitivity through the transition."
          }
        </P>
        <H3>{"Sleep"}</H3>
        <P>
          {
            "Night changes interrupt sleep, and poor sleep raises appetite and lowers resilience. Overnight protection, a dark towel on the sheet, and a set plan for the second night reduce the vigilance that keeps you awake."
          }
        </P>
        <H3>{"Alcohol"}</H3>
        <P>
          {
            "Alcohol worsens sleep and hot flashes, and heavy drinking affects the liver, which makes clotting factors. Keeping it modest helps on several fronts."
          }
        </P>
        <H3>{"Heat and comfort"}</H3>
        <P>
          {
            "A heating pad or hot water bottle can ease cramps. Use a moderate setting and do not sleep on an electric pad."
          }
        </P>
        <H3>{"Supplements"}</H3>
        <P>
          {
            'Iron for a documented deficiency has a clear role. Vitamin D is worth discussing if you are low, which is common in northern winters, though it is not a bleeding treatment. Be wary of products promising to "balance hormones," "detox estrogen," or "shrink fibroids." If a supplement affects clotting, it can make bleeding worse or complicate surgery. Stop non-essential supplements before a procedure as your surgical team advises. Our guide to '
          }
          <PL slug="functional-medicine-legit-evidence-women-michigan-wisconsin">
            {"whether functional medicine is legitimate"}
          </PL>
          {" explains how to judge claims like these."}
        </P>
        <Fig
          src={img15}
          alt={"A woman in her late 40s lifting a light dumbbell in a basement home gym in winter"}
          caption={"Keep moving, and scale effort to your energy and your blood count."}
        />
        <Fig
          src={img22}
          alt={
            "A woman in her mid 40s resting on a sofa with a hot water bottle on her lower abdomen on a winter day in Ann Arbor"
          }
          caption={"Comfort measures help with cramps. They do not replace finding the cause."}
        />
      </section>
      <section id="managing-heavy-days">
        <H2>{"Getting Through the Heavy Days While You Wait"}</H2>
        <P>
          {"Appointments take time. Here is how to make the meantime safer and less miserable."}
        </P>
        <H3>{"Products and capacity"}</H3>
        <UL>
          <li>{"Overnight and postpartum style pads hold far more than regular pads."}</li>
          <li>{"Period underwear works well as backup."}</li>
          <li>
            {
              "A menstrual cup or disc holds more than most tampons and lets you see volume. If you have an IUD, ask your clinician before using a cup, because suction or tugging on the strings may matter."
            }
          </li>
          <li>
            {
              "Use the lowest tampon absorbency that manages your flow and change it regularly. Do not leave one in longer than the package directs, because of the risk of toxic shock syndrome."
            }
          </li>
        </UL>
        <Fig
          src={img20}
          alt={
            "Pads, tampons, a menstrual cup, and a folded dark towel arranged on a bathroom shelf"
          }
          caption={
            "Higher capacity options make the heaviest days manageable while you work on the cause."
          }
        />
        <H3>{"A heavy day kit"}</H3>
        <P>
          {
            "Keep one in your car and one at work: two high capacity pads, tampons if you use them, spare underwear and dark pants, wipes, a sealable bag, your medicine list, and water. In a northern winter, keep the car kit somewhere it will not freeze if it includes wipes or liquids."
          }
        </P>
        <H3>{"A plan for the night"}</H3>
        <P>
          {
            "Double up before bed, put a waterproof layer under a dark towel, and set one alarm rather than lying awake wondering."
          }
        </P>
        <H3>{"A safety threshold"}</H3>
        <P>
          {
            "Decide in advance: if you soak one pad an hour for two hours, or feel faint, you get help. Tell someone at home what that threshold is."
          }
        </P>
        <H3>{"Work"}</H3>
        <P>
          {
            'You do not owe anyone details. "I have a medical condition that causes unpredictable symptoms a few days a month" is enough to ask for a nearby restroom, flexibility to work from home on the worst day, or breaks. Some women may qualify for protected leave for a serious health condition. Ask your human resources office what applies.'
          }
        </P>
        <H3>{"Travel and the outdoors"}</H3>
        <P>
          {
            "Heavy periods and deer camp, a Boundary Waters style paddle trip, or a long day on the boat are a difficult combination. Pack more than you think you need, plan how to carry out used products where there are no bins, and do not head somewhere remote if you are soaking hourly or feeling faint."
          }
        </P>
        <H3>{"Sex and intimacy"}</H3>
        <P>
          {
            'Bleeding and pain can put distance between partners. Name it plainly. A sentence such as "this is physical and I am getting it checked" often relieves the other person\'s quiet worry that it is about them.'
          }
        </P>
      </section>
      <section id="emotional-weight">
        <H2>{"The Emotional Weight"}</H2>
        <P>
          {
            "Living with unpredictable bleeding is wearing in a way that is hard to explain. Women describe vigilance, checking chairs, turning down invitations, and a sense that their body has stopped being reliable. Add the fatigue of low iron and the mood shifts of perimenopause, and it is easy to conclude that you are simply not coping well."
          }
        </P>
        <P>
          {
            "You are coping with a great deal. If you have persistent low mood, loss of interest, severe anxiety, or thoughts of harming yourself, tell a clinician. In a crisis, call or text 988, the Suicide and Crisis Lifeline, at any hour. Treating the bleeding and the iron deficiency often helps mood, but mood deserves care in its own right."
          }
        </P>
        <P>
          {
            "It also helps to say it out loud. Many women discover that a sister or a friend has been through the same thing and has a recommendation."
          }
        </P>
      </section>
      <section id="michigan-and-wisconsin">
        <H2>{"Care in Michigan and Wisconsin"}</H2>
        <P>
          {"The medicine of heavy bleeding is the same in Marquette as in Madison. Access is not."}
        </P>
        <H3>{"Where the gaps are"}</H3>
        <P>
          {
            "Both states have areas with too few primary care clinicians. As of December 31, 2025, data compiled by KFF showed 280 primary care shortage area designations in Michigan, covering about 2.63 million people, and 175 in Wisconsin, covering about 2.01 million"
          }
          <C n={68} />
          {
            ". Those figures describe primary care, not gynecology, but women in the Upper Peninsula, the northern Lower Peninsula, the Northwoods, and the Driftless area will recognize the pattern of long drives and long waits."
          }
        </P>
        <Fig
          src={img13}
          alt={
            "A car with headlights on a snowy two lane road through pine forest in Michigan's Upper Peninsula"
          }
          caption={"For many women, distance and weather shape which care is realistic."}
        />
        <H3>{"A practical sequence when specialists are far away"}</H3>
        <OL>
          <li>
            {
              "Start with a primary care clinician or a telehealth visit for a history, pregnancy test if needed, blood count, ferritin, and thyroid testing where indicated."
            }
          </li>
          <li>{"Treat iron deficiency now."}</li>
          <li>
            {
              "Schedule imaging at the closest facility. Ask whether saline ultrasound is available if a standard scan is unclear."
            }
          </li>
          <li>
            {
              "Arrange a biopsy if your age or history calls for it. Many primary care and women's health clinicians can perform one."
            }
          </li>
          <li>
            {
              "Travel to a gynecologist or a fibroid center once, with all your reports in hand, so the visit is used for decisions rather than for starting over."
            }
          </li>
          <li>{"Do follow up by telehealth where possible."}</li>
        </OL>
        <H3>{"What telehealth can and cannot do"}</H3>
        <P>
          {
            "Telehealth can take a thorough history, review your records, order and interpret blood tests, discuss and prescribe many medicines when appropriate, monitor iron, and coordinate referrals. It cannot examine your pelvis, perform an ultrasound or biopsy, place an IUD, or manage an emergency. A practice should tell you that plainly."
          }
        </P>
        <P>
          {
            "For telehealth, the clinician generally needs to be licensed in the state where you are located at the time of the visit. You can check a license through "
          }
          <X href="https://www.michigan.gov/en/lara/bureau-list/bpl/miplus">
            {"Michigan's licensing system, MiPLUS"}
          </X>
          {", or through "}
          <X href="https://dsps.wi.gov/pages/Home.aspx">
            {"Wisconsin's Department of Safety and Professional Services"}
          </X>
          {". Our "}
          <SL to="/michigan-telehealth">{"Michigan telehealth"}</SL>
          {", "}
          <SL to="/wisconsin-telehealth">{"Wisconsin telehealth"}</SL>
          {", and "}
          <SL to="/grand-rapids-telehealth">{"Grand Rapids telehealth"}</SL>
          {" pages explain how visits and local lab draws work, and our "}
          <PL slug="medical-weight-loss-hormone-therapy-michigan-wisconsin-cities">
            {"city by city guide"}
          </PL>
          {" covers communities across both states."}
        </P>
        <Fig
          src={img10}
          alt={
            "A woman in her mid 40s having a video visit on a laptop at the kitchen table of a rural Wisconsin farmhouse"
          }
          caption={
            "Much of the first workup can begin from home. Imaging, biopsy, and procedures cannot."
          }
        />
        <H3>{"Cost and insurance"}</H3>
        <P>
          {
            "Coverage for ultrasound, biopsy, IUDs, ablation, fibroid procedures, and hysterectomy depends on your plan, and medicines such as the fibroid combinations often require prior authorization. Before a procedure, ask your insurer for the procedure codes and your expected share, and ask the facility for an estimate. If you have no insurance or a high deductible, ask health systems about financial assistance, and look for community health centers that use sliding fees."
          }
        </P>
        <P>
          {
            "Novaleo is a cash pay practice and does not bill insurance, although HSA and FSA cards are accepted. Your insurance can often still be used for imaging, procedures, and specialist care ordered through in-network clinicians. Ask before assuming either way. See our "
          }
          <SL to="/functional-medicine-cost">{"cost page"}</SL>
          {"."}
        </P>
        <H3>{"Seasons"}</H3>
        <P>
          {
            "Winter adds two practical issues. Vitamin D runs low in northern latitudes, and fatigue from low iron can be mistaken for seasonal sluggishness. If you feel flat every February and also flood every month, test rather than guess."
          }
        </P>
        <H3>{"Farm families, shift workers, and women who cannot step away"}</H3>
        <P>
          {
            "A nurse on a twelve hour shift in Lansing, a dairy farmer in Marathon County, and a line worker in Janesville cannot always get to a bathroom when they need one. Tell your clinician what your days look like. A treatment that requires remembering a pill three times a day during a double shift may not be the right one for you."
          }
        </P>
      </section>
      <section id="prepare-for-your-visit">
        <H2>{"How to Prepare for Your Appointment"}</H2>
        <P>{"A prepared patient gets further in fifteen minutes."}</P>
        <H3>{"Write a one page summary"}</H3>
        <UL>
          <li>{"Your age and the first day of your last three periods."}</li>
          <li>{"Days of bleeding and number of heavy days."}</li>
          <li>
            {"How often you change on the worst day, clot size, night changes, flooding episodes."}
          </li>
          <li>{"Bleeding between periods or after sex."}</li>
          <li>{"Pain and pressure symptoms."}</li>
          <li>{"Fatigue, breathlessness, ice craving, restless legs, hair shedding."}</li>
          <li>{"Medicines, supplements, blood thinners, contraception."}</li>
          <li>
            {"Your history of bleeding after births, surgery, or dental work, and family history."}
          </li>
          <li>{"Your top two goals."}</li>
        </UL>
        <Fig
          src={img12}
          alt={
            "A woman in her mid 40s writing notes in a small notebook at a kitchen counter in the evening in Madison"
          }
          caption={"One page of notes can change the whole visit."}
        />
        <H3>{"Words that help"}</H3>
        <P>
          {
            'Instead of "my periods are kind of bad," say: "I am changing a super pad every hour and a half on day two, I passed clots larger than a quarter three times last month, and I missed a day of work."'
          }
        </P>
        <H3>{"Ten questions to ask"}</H3>
        <OL>
          <li>{"What do you think is causing my bleeding?"}</li>
          <li>{"Am I anemic, and what is my ferritin?"}</li>
          <li>{"Do I need a pregnancy test?"}</li>
          <li>{"Do I need an ultrasound, and should it be timed to my cycle?"}</li>
          <li>{"Do I need an endometrial biopsy? If not, why not?"}</li>
          <li>{"Could I have a bleeding disorder or a thyroid problem?"}</li>
          <li>{"What can reduce the bleeding now, while we investigate?"}</li>
          <li>{"What are all my options, including ones you do not offer?"}</li>
          <li>{"What should make me call you or go to the emergency room?"}</li>
          <li>{"When will we check whether this is working?"}</li>
        </OL>
        <H3>{"If you are dismissed"}</H3>
        <P>
          {
            'Stay calm and specific. "I understand this may be perimenopause. What have we done to rule out other causes? Please note in my chart that I asked for a ferritin and an evaluation of the lining, and your reason if you advise against it." If you still are not heard, ask for a referral or see another clinician. You are allowed to.'
          }
        </P>
      </section>
      <section id="thirty-day-plan">
        <H2>{"A 30 Day Plan"}</H2>
        <H3>{"Week one: document and check safety"}</H3>
        <P>
          {
            "Start your bleeding log. Review the emergency signs with someone in your household. Gather old lab results and imaging reports. Book the visit and say it is for heavy menstrual bleeding."
          }
        </P>
        <H3>{"Week two: blood work and first decisions"}</H3>
        <P>
          {
            "Have your blood count, ferritin, and any other indicated tests. If you are iron deficient, agree on a replacement plan. Ask about something to use on your next heavy days if the workup is not finished."
          }
        </P>
        <H3>{"Week three: imaging and tissue"}</H3>
        <P>
          {
            "Schedule your ultrasound, ideally just after a period if your clinician advises. Arrange a biopsy if indicated. Check your cervical screening, and if you are 45 or older, your colorectal screening."
          }
        </P>
        <H3>{"Week four: review and choose"}</H3>
        <P>
          {
            "Go through results. Ask what has been ruled out. Compare two or three treatment options against your goals. Choose one, set a date to judge it, and write down what would make you change course."
          }
        </P>
        <P>
          {"Real waiting lists can stretch this to two or three months. The sequence still holds."}
        </P>
      </section>
      <section id="four-stories">
        <H2>{"Four Women, Four Different Answers"}</H2>
        <P>
          {
            "These are composites written to show how the same complaint leads to different answers. They are not real patients."
          }
        </P>
        <H3>{'Dana, 45, Grand Rapids: "I thought it was just my age"'}</H3>
        <P>
          {
            "Dana manages a dental office. Over a year her periods stretched to nine days, and she began chewing ice through the afternoon. Her annual labs included a blood count that was at the low edge of normal. Nobody had checked ferritin. When she finally asked, it was 7."
          }
        </P>
        <P>
          {
            "Ultrasound suggested a polyp. Hysteroscopy confirmed it and removed it the same morning, and the tissue was benign. With iron taken on alternate days, her energy returned over about three months."
          }
        </P>
        <P>
          {
            "The lesson: the blood count alone was falsely comforting, and the cause was fixable in one visit once someone looked."
          }
        </P>
        <H3>{"Renee, 47, Milwaukee: fibroids and a family pattern"}</H3>
        <P>
          {
            "Renee's mother and aunt both had hysterectomies in their 40s, and she assumed that was her future. She was passing large clots and using a tampon and pad together. Her hemoglobin was low. Imaging showed several fibroids, one of them distorting the cavity."
          }
        </P>
        <P>
          {
            "Her gynecologist laid out the choices: removal of the cavity fibroid through the cervix, a fibroid medicine while iron was replaced, embolization, myomectomy, or hysterectomy. Renee chose to have the cavity fibroid removed first and to revisit the rest in six months. She also asked, correctly, how any future surgery would handle morcellation."
          }
        </P>
        <P>{"The lesson: a family history of hysterectomy is not a treatment plan."}</P>
        <H3>{"Kristin, 45, Wausau: no periods, then a flood"}</H3>
        <P>
          {
            "Kristin's cycles became erratic. She would go eleven weeks with nothing and then bleed heavily for twelve days. She was relieved during the gaps and took them as a sign that menopause was near. Her history included irregular periods as a young woman."
          }
        </P>
        <P>
          {
            "Because of her age and the long gaps, her clinician did a biopsy. It showed hyperplasia without atypia. She had a levonorgestrel IUD placed, with repeat sampling planned, and the follow up sample was normal."
          }
        </P>
        <P>
          {
            "The lesson: long gaps are not always reassuring. The lining may be waiting without protection."
          }
        </P>
        <H3>{"Marie, 44, Marquette: heavy since age thirteen"}</H3>
        <P>
          {
            'Marie had always bled heavily. She bruised easily and had needed extra stitches after a tooth extraction. She assumed she was "a bleeder" like her father. When perimenopause made her periods unmanageable, a thorough history prompted testing, and a hematologist diagnosed von Willebrand disease.'
          }
        </P>
        <P>
          {
            "Her plan included tranexamic acid on heavy days, iron, and a written protocol for any future procedure. Her daughter was later tested too."
          }
        </P>
        <P>{"The lesson: ask about the first period, not only the recent ones."}</P>
        <Fig
          src={img09}
          alt={
            "A tired woman in her mid 40s catching her breath on a bench along the Lake Michigan shore in autumn"
          }
          caption={"Breathlessness on an easy walk can be a sign of low iron."}
        />
      </section>
      <section id="myths">
        <H2>{"Myths That Keep Women Bleeding"}</H2>
        <H3>{'"Heavy periods are just part of perimenopause."'}</H3>
        <P>
          {
            "Heavy periods are common in perimenopause. That does not tell you why yours are heavy or whether you are anemic."
          }
        </P>
        <H3>{'"Clots are always normal."'}</H3>
        <P>
          {
            "Small clots can be. Large or frequent clots suggest significant volume and deserve evaluation."
          }
        </P>
        <H3>{'"My Pap was normal, so my uterus is fine."'}</H3>
        <P>{"A Pap checks the cervix. It does not check the lining of the uterus."}</P>
        <H3>{'"My blood count is normal, so my iron is fine."'}</H3>
        <P>{"Iron stores can be depleted with a normal hemoglobin. Ask for ferritin."}</P>
        <H3>{"\"I'm 45, I can't get pregnant.\""}</H3>
        <P>{"You can, as long as you are still ovulating, even irregularly."}</P>
        <H3>{'"Skipping periods means things are calming down."'}</H3>
        <P>
          {
            "Sometimes. Long gaps followed by heavy bleeding can also mean the lining is building without progesterone."
          }
        </P>
        <H3>{'"The only real fix is a hysterectomy."'}</H3>
        <P>
          {
            "Many women are treated successfully with medicines, an IUD, or a procedure that keeps the uterus."
          }
        </P>
        <H3>{'"An IUD is only for birth control."'}</H3>
        <P>{"The levonorgestrel IUD is also a labeled treatment for heavy menstrual bleeding."}</P>
        <H3>{'"Natural progesterone cream will protect my lining."'}</H3>
        <P>{"Do not rely on creams to protect the lining or control bleeding."}</P>
        <H3>{'"If I just lose weight, it will stop."'}</H3>
        <P>
          {"Weight can influence bleeding, but delaying evaluation while you try is a mistake."}
        </P>
        <H3>{'"A normal ultrasound means nothing is wrong."'}</H3>
        <P>{"It lowers the chance of some causes. It does not exclude all of them."}</P>
        <H3>{'"Waiting it out costs nothing."'}</H3>
        <P>
          {"It can cost iron, energy, work, and occasionally the chance to catch something early."}
        </P>
      </section>
      <section id="what-we-do-not-know">
        <H2>{"What Research Has Not Settled"}</H2>
        <P>{"Honesty requires saying where the evidence is thin."}</P>
        <UL>
          <li>
            {
              "The best ferritin target for women without anemia is not firmly established, and different groups use different thresholds"
            }
            <C n={[43, 44, 45]} />
            {"."}
          </li>
          <li>
            {
              "Guidelines differ on who needs a biopsy at first evaluation, with U.S. guidance using an age threshold and UK guidance weighing risk features"
            }
            <C n={[12, 8]} />
            {"."}
          </li>
          <li>
            {
              "Many medical treatment trials enrolled women with regular cycles and no structural disease, so they apply less directly to the chaotic cycles of late perimenopause"
            }
            <C n={[58, 52]} />
            {"."}
          </li>
          <li>
            {"Long term comparisons among newer fibroid procedures are limited"}
            <C n={66} />
            {"."}
          </li>
          <li>
            {
              "Fibroid medicines have limits on duration, and what happens after stopping matters for women years from menopause"
            }
            <C n={47} />
            {"."}
          </li>
          <li>
            {"Adenomyosis is still defined inconsistently between studies"}
            <C n={[4, 29]} />
            {"."}
          </li>
        </UL>
        <P>
          {
            "Uncertainty is a reason for shared decisions and follow up, not a reason to do nothing."
          }
        </P>
      </section>
      <section id="other-conditions">
        <H2>{"Heavy Periods at 45 Alongside Other Health Conditions"}</H2>
        <P>
          {
            "Very few women arrive at 45 with a blank medical history. The condition you already have can change both what is causing the bleeding and which treatments are safe. Find the headings that apply to you."
          }
        </P>
        <H3>{"High blood pressure"}</H3>
        <P>
          {
            "Blood pressure matters first because estrogen containing contraceptives are generally not appropriate when it is uncontrolled, and the fibroid combination medicines list uncontrolled hypertension as a reason not to use them"
          }
          <C n={[47, 64]} />
          {". Anti-inflammatory medicines can raise blood pressure and add cardiovascular risk"}
          <C n={53} />
          {
            ". Bring recent readings to your visit, ideally several taken at home. Options that do not depend on estrogen, such as the levonorgestrel IUD, progestogen treatment, or a procedure, are often easier to fit in. Treating the blood pressure itself widens your choices."
          }
        </P>
        <H3>{"Migraine"}</H3>
        <P>
          {
            "Tell your clinician exactly what your headaches are like, and in particular whether you have visual changes, numbness, or speech difficulty before or during them. Migraine with aura is a common reason to avoid estrogen containing contraception. It does not remove your options. It redirects them."
          }
        </P>
        <P>
          {
            "Also remember that low iron can cause headaches of its own, and that the drop in estrogen just before a period is a recognized migraine trigger for some women. A record that notes both headaches and bleeding can show the connection."
          }
        </P>
        <H3>{"A history of blood clots, or a clotting disorder"}</H3>
        <P>
          {
            "This is the situation that most changes the list. Tranexamic acid is contraindicated with a history of thrombosis"
          }
          <C n={15} />
          {
            ". Estrogen containing contraceptives and fibroid combination medicines are also ruled out"
          }
          <C n={47} />
          {". Some progestogen tablets carry the same warning in their labeling"}
          <C n={[56, 57]} />
          {
            '. A levonorgestrel IUD is frequently discussed in this situation, as are procedures, but the plan should be made together by your gynecologist and whoever manages your clotting. Say "I have had a blood clot" at the start of every visit, even if it was twenty years ago.'
          }
        </P>
        <H3>{"Taking a blood thinner now"}</H3>
        <P>
          {
            "Do not stop it. Ask for three things: a blood count and ferritin, a gynecologic evaluation to find any structural cause, and a conversation between the prescriber and the gynecologist. Bleeding on a blood thinner can unmask a polyp or fibroid that was quiet before. Heavy bleeding in this setting should not simply be blamed on the medicine without looking."
          }
        </P>
        <H3>{"Diabetes, prediabetes, and insulin resistance"}</H3>
        <P>
          {
            "These raise the importance of checking the lining, because they are among the factors linked with overgrowth and endometrial cancer risk. Keep your A1c and other measures current. If you are using a GLP-1 medicine for diabetes or weight, remember the oral contraceptive interaction with tirzepatide"
          }
          <C n={40} />
          {
            ". Severe anemia and iron treatment can also affect how an A1c result reads, so tell the person interpreting it."
          }
        </P>
        <H3>{"Higher body weight"}</H3>
        <P>
          {
            "Weight affects estrogen exposure and was associated with heavy bleeding in the SWAN calendars"
          }
          <C n={1} />
          {
            ". It can make an ultrasound harder to read and can affect which surgical route is offered. None of this justifies delay. A woman should not be told to lose weight before anyone will look at her lining. If weight is something you want to work on, do it alongside the evaluation, not in place of it."
          }
        </P>
        <H3>{"Hypothyroidism already on treatment"}</H3>
        <P>
          {
            "If you take levothyroxine, have your level checked when bleeding changes. Under treated hypothyroidism can contribute. Iron tablets reduce levothyroxine absorption, so keep them several hours apart and ask about rechecking your TSH a couple of months after starting iron."
          }
        </P>
        <H3>{"Celiac disease, inflammatory bowel disease, or weight loss surgery"}</H3>
        <P>
          {
            "These reduce iron absorption or add a second source of loss, so iron deficiency can be deeper and slower to correct"
          }
          <C n={10} />
          {
            ". Intravenous iron may enter the conversation earlier. Persistent low iron despite a good plan is also a reason to ask whether an absorption problem has been missed."
          }
        </P>
        <H3>{"Kidney or liver disease"}</H3>
        <P>
          {
            "Both can affect clotting and drug dosing. The tranexamic acid dose is lowered when kidney function is reduced"
          }
          <C n={15} />
          {". Anti-inflammatory medicines are often best avoided."}
        </P>
        <H3>{"Breast cancer, now or in the past"}</H3>
        <P>
          {
            "Hormonal options are restricted or need a specialist's input, and labeling for several of these medicines lists breast cancer as a contraindication"
          }
          <C n={[60, 47]} />
          {
            ". If you take tamoxifen, any abnormal bleeding needs prompt evaluation, because tamoxifen affects the lining and is associated with polyps and, less often, cancer"
          }
          <C n={[5, 8]} />
          {". Include your oncologist in the plan."}
        </P>
        <H3>{"Autoimmune disease"}</H3>
        <P>
          {
            "Some autoimmune conditions and their treatments affect platelets or clotting, and some people with lupus carry antibodies that raise clot risk. Bring your full history and medicine list."
          }
        </P>
        <Callout title={"A simple habit that prevents mistakes"}>
          <P>
            {
              "Keep one up to date page listing your conditions, past clots or bleeding episodes, medicines, and allergies. Hand it to every new clinician. It takes ten minutes to make and it stops unsafe options from being offered to you."
            }
          </P>
        </Callout>
      </section>
      <section id="what-tests-feel-like">
        <H2>{"What to Expect at Each Test"}</H2>
        <P>
          {
            "Fear of the unknown keeps many women from booking. Here is what each step is usually like."
          }
        </P>
        <H3>{"Before any of them"}</H3>
        <P>
          {
            'You can ask for a chaperone or bring a support person. You can ask the clinician to explain each step before doing it. You can say "stop." If you have had painful or traumatic pelvic examinations, or experienced sexual trauma, say so in whatever words you are comfortable with. It changes how a careful clinician approaches you.'
          }
        </P>
        <P>
          {
            "You do not need to cancel an examination just because you are bleeding, but call the office and ask. Some tests are best done on particular days, and others can proceed."
          }
        </P>
        <H3>{"The pelvic examination"}</H3>
        <P>
          {
            "It takes a few minutes. A speculum lets the clinician see the cervix, and then two gloved fingers and a hand on the abdomen feel the size and tenderness of the uterus and ovaries. Pressure is normal. Sharp pain is worth saying out loud. Smaller speculums exist, and you can ask for one."
          }
        </P>
        <H3>{"The ultrasound"}</H3>
        <P>
          {
            "For an abdominal scan you may be asked to arrive with a full bladder. For a vaginal scan you empty it. The vaginal probe is slim, covered, and lubricated, and you can often insert it yourself if you prefer. The technologist may press or angle it to see each ovary. They usually cannot interpret the images for you on the spot. Ask when the report will be ready and who will call you."
          }
        </P>
        <H3>{"The saline ultrasound"}</H3>
        <P>
          {
            "A speculum is placed, the cervix is cleaned, and a very thin catheter is passed through it. Saline flows in slowly while the scan continues. Expect cramping, some watery discharge afterward, and occasionally lightheadedness. A pregnancy test is done first."
          }
        </P>
        <H3>{"The biopsy"}</H3>
        <P>
          {
            "After the speculum, the cervix is cleaned and sometimes gently held with an instrument. The sampling tube passes into the uterus and suction draws out a sample. The strong cramp usually lasts well under a minute. Some spotting afterward is expected. Call for fever, worsening pain, foul smelling discharge, or heavy bleeding."
          }
        </P>
        <P>
          {
            "Ask ahead of time what the office offers for pain. Options may include an anti-inflammatory beforehand, a local anesthetic, or performing the biopsy during a hysteroscopy with more complete pain control."
          }
        </P>
        <H3>{"Hysteroscopy"}</H3>
        <P>
          {
            "In the office, a narrow camera passes through the cervix, often without a speculum, and fluid expands the cavity so the clinician can see it on a screen. Many women watch. Cramping is common. In an operating room you may have sedation or general anesthesia, which is often chosen for larger polyps or fibroids, a tight cervix, or personal preference. Plan for someone to drive you if you will be sedated, which matters if the hospital is an hour from home."
          }
        </P>
        <H3>{"MRI"}</H3>
        <P>
          {
            "You lie still on a table that slides into a scanner for around half an hour or more. It is loud. There is no radiation. Tell the staff about implanted devices, metal fragments, and claustrophobia. Most modern IUDs can be scanned under specified conditions, so mention yours."
          }
        </P>
        <H3>{"Waiting for results"}</H3>
        <P>
          {
            "Waiting is often the hardest part. Ask two questions before you leave: when will the result be back, and what should I do if I have not heard by then. A portal message is not a plan. Book the follow up before you go."
          }
        </P>
      </section>
      <section id="first-six-months">
        <H2>{"Living With Each Treatment: The First Six Months"}</H2>
        <P>
          {
            "Treatments fail far more often from unmet expectations than from not working. Here is what the early months tend to look like and when to check in."
          }
        </P>
        <H3>{"Levonorgestrel IUD"}</H3>
        <UL>
          <li>{"First days: cramping and light bleeding."}</li>
          <li>
            {
              "Weeks one to twelve: irregular spotting is the rule. Some women have more bleeding days than before, although usually lighter."
            }
          </li>
          <li>
            {"Months three to six: bleeding days generally fall"}
            <C n={54} />
            {"."}
          </li>
          <li>
            {
              "Call for severe pain, fever, foul discharge, a change in the strings, feeling the hard plastic of the device, a positive pregnancy test, or heavy bleeding that does not ease."
            }
          </li>
          <li>{"Check in around six weeks for placement, and judge the benefit at six months."}</li>
        </UL>
        <P>
          {
            "A practical tip: decide with your clinician in advance what you will do about annoying spotting, so that you are not left to choose between tolerating it and having the device removed."
          }
        </P>
        <H3>{"Tranexamic acid"}</H3>
        <UL>
          <li>
            {
              "Take it only on heavy days, at the prescribed dose, for no more than five days per period"
            }
            <C n={15} />
            {"."}
          </li>
          <li>{"You should notice a difference in the first cycle or two."}</li>
          <li>
            {
              "Call immediately for leg swelling or pain, chest pain, sudden breathlessness, severe headache, weakness, or vision change."
            }
          </li>
          <li>
            {"Review after about three cycles. If it has not helped, ask why and what is next."}
          </li>
        </UL>
        <H3>{"Anti-inflammatory medicines"}</H3>
        <UL>
          <li>{"Start at the onset of bleeding or cramps as directed, with food."}</li>
          <li>{"Stop and call for stomach pain, black stools, swelling, or breathlessness."}</li>
          <li>{"Ask how many days a month is safe for you."}</li>
        </UL>
        <H3>{"Cyclical or continuous progestogens"}</H3>
        <UL>
          <li>{"Take them on the exact days prescribed. A calendar alarm helps."}</li>
          <li>{"A withdrawal bleed often follows the end of a course."}</li>
          <li>
            {
              "Mood, bloating, sleepiness, or breast tenderness are worth reporting, because a different progestogen or schedule may suit you better."
            }
          </li>
          <li>{"If you bleed heavily in the middle of a course, call."}</li>
        </UL>
        <H3>{"Combined pills, patch, or ring"}</H3>
        <UL>
          <li>{"Irregular spotting is common for the first few months."}</li>
          <li>{"Check your blood pressure after starting."}</li>
          <li>
            {
              "Know the clot warning signs: a swollen painful calf, chest pain, sudden breathlessness, coughing blood, sudden severe headache, vision loss, or weakness on one side."
            }
          </li>
          <li>
            {
              "Weight medicines that slow stomach emptying may affect pills, so ask about a non-oral form"
            }
            <C n={40} />
            {"."}
          </li>
        </UL>
        <H3>{"Fibroid combination medicines"}</H3>
        <UL>
          <li>
            {"Bleeding often improves within the first months, and many women stop bleeding"}
            <C n={[62, 63]} />
            {"."}
          </li>
          <li>
            {"Use non-hormonal contraception throughout"}
            <C n={47} />
            {"."}
          </li>
          <li>
            {
              "Ask about a bone density test, and keep track of your total months on treatment, since use is limited to 24"
            }
            <C n={[47, 64]} />
            {"."}
          </li>
          <li>{"Plan now for what happens when you stop."}</li>
        </UL>
        <H3>{"After hysteroscopic removal"}</H3>
        <UL>
          <li>{"Light bleeding or discharge for a few days to weeks is typical."}</li>
          <li>{"Expect to hear the pathology result."}</li>
          <li>
            {
              "Track the next three periods. If bleeding does not improve, something else may also be contributing."
            }
          </li>
        </UL>
        <H3>{"After ablation"}</H3>
        <UL>
          <li>{"Watery or bloody discharge for several weeks."}</li>
          <li>{"The effect is judged over several months."}</li>
          <li>{"Continue contraception."}</li>
          <li>
            {
              "Report new cyclic pelvic pain, which can occur if blood is trapped behind scar tissue, and any change in bleeding after it had settled."
            }
          </li>
        </UL>
        <H3>{"After embolization or radiofrequency ablation"}</H3>
        <UL>
          <li>
            {
              "Cramping, fatigue, and sometimes low fever in the first days, with a written pain plan."
            }
          </li>
          <li>
            {"Fever that is high or persistent, foul discharge, or worsening pain needs a call."}
          </li>
          <li>
            {"Fibroid shrinkage takes months"}
            <C n={66} />
            {"."}
          </li>
        </UL>
        <H3>{"After hysterectomy"}</H3>
        <UL>
          <li>{"Weeks of restricted lifting and no intercourse until your surgeon clears you."}</li>
          <li>{"Walking early helps prevent clots."}</li>
          <li>
            {
              "Report fever, leg swelling, chest pain, breathlessness, heavy vaginal bleeding, wound changes, or difficulty urinating."
            }
          </li>
        </UL>
        <H3>{"Iron, alongside any of these"}</H3>
        <P>
          {
            "Energy often begins to improve within weeks. Stores take months. Recheck ferritin, because feeling somewhat better is not the same as being replete."
          }
        </P>
        <Cta
          heading={"Stuck on a treatment that is not working?"}
          body={
            "A second look at the diagnosis and the plan is reasonable. We help Michigan and Wisconsin women review what has been tried and coordinate the next referral."
          }
        />
      </section>
      <section id="age-by-age">
        <H2>{"Early 40s, Mid 40s, Late 40s, and Beyond: What Shifts"}</H2>
        <P>
          {
            "Women search for their exact age, so here is how the picture tends to change. These are tendencies, not rules."
          }
        </P>
        <H3>{"Heavy periods at 40 to 43"}</H3>
        <P>
          {
            "Cycles are often still regular. A new heavy pattern at this stage, with predictable timing, makes me look carefully for fibroids, polyps, adenomyosis, thyroid disease, a copper IUD, or low iron from years of accumulated loss. Future pregnancy may still be on the table, which affects treatment. Our guide to "
          }
          <PL slug="perimenopause-in-your-30s-michigan-wisconsin">{"perimenopause in your 30s"}</PL>
          {" covers the earliest hormonal signs."}
        </P>
        <H3>{"Heavy periods at 44 to 46"}</H3>
        <P>
          {
            "Cycle length often starts to shift. This is when a heavy pattern is most likely to be attributed to perimenopause without further testing. It is also the age at which U.S. guidance lowers the bar for endometrial biopsy"
          }
          <C n={12} />
          {". Both facts should be on the table at the same visit."}
        </P>
        <H3>{"Heavy periods at 47 to 49"}</H3>
        <P>
          {
            "Skipped periods and floods become more common. Long gaps make the question of unopposed estrogen more important. Some women can bridge to menopause with an IUD or a medicine. Others have already spent years exhausted and want something definitive. Both are reasonable."
          }
        </P>
        <H3>{"Heavy periods at 50 and older"}</H3>
        <P>
          {
            "Many women have reached menopause by now, and many have not. Periods that continue into the 50s deserve an up to date look at the lining and uterus rather than an assumption. Fibroid surgery at this age raises the morcellation caution described earlier"
          }
          <C n={28} />
          {". Cardiovascular and clot risk rise with age, which narrows some hormonal choices"}
          <C n={18} />
          {"."}
        </P>
        <H3>{"After menopause"}</H3>
        <P>
          {
            "There are no more periods, so there is no such thing as a heavy one. Any bleeding is new and needs evaluation"
          }
          <C n={9} />
          {"."}
        </P>
      </section>
      <section id="lookalikes">
        <H2>{"The Lookalikes: Symptoms That Travel With Heavy Periods"}</H2>
        <P>
          {
            "Women rarely come in with bleeding alone. They come in with a cluster, and the cluster can point in more than one direction."
          }
        </P>
        <H3>{"Fatigue"}</H3>
        <P>
          {
            "Possible contributors include low iron, anemia, thyroid disease, broken sleep from night sweats or night changes, depression, sleep apnea, blood sugar problems, and simply carrying too much. Testing iron and thyroid first is efficient. If they are corrected and you remain exhausted, keep looking."
          }
        </P>
        <H3>{"Weight gain and bloating"}</H3>
        <P>
          {
            "Midlife changes in body composition are real, and so is the possibility that a large fibroid is taking up room in your pelvis. A belly that is firm, growing, and accompanied by urinary frequency should be examined. Persistent bloating, feeling full quickly, and pelvic pain are also symptoms that can come from the ovaries, and if they are new and occur most days for a few weeks, ask for an evaluation."
          }
        </P>
        <H3>{"Heart palpitations"}</H3>
        <P>
          {
            "Anemia, thyroid disease, and perimenopause can each cause them. So can heart rhythm problems. Palpitations with fainting, chest pain, or breathlessness are an emergency."
          }
        </P>
        <H3>{"Anxiety and low mood"}</H3>
        <P>
          {
            "Hormone shifts, iron deficiency, poor sleep, and the stress of unpredictable bleeding all feed it. Treat the bleeding and the iron, and address mood directly as well."
          }
        </P>
        <H3>{"Brain fog"}</H3>
        <P>
          {
            "Common in perimenopause and in iron deficiency. A sudden change, getting lost in familiar places, or difficulty managing tasks you have always managed should be assessed separately and promptly."
          }
        </P>
        <H3>{"Digestive symptoms"}</H3>
        <P>
          {
            "Iron tablets can upset the gut. Gut conditions can reduce iron absorption. Fibroids can press on the bowel. Our "
          }
          <PL slug="gut-health-hormones-women-michigan-wisconsin">{"gut health guide"}</PL>
          {" covers the digestive side."}
        </P>
        <H3>{"Joint aches and poor recovery"}</H3>
        <P>
          {"These often arrive with the transition. Our guide to "}
          <PL slug="peptides-bpc-157-safety-women-michigan-wisconsin">
            {"peptides and joint pain claims"}
          </PL>
          {" covers what has evidence and what does not."}
        </P>
      </section>
      <section id="for-families">
        <H2>{"A Note for Partners, Daughters, and Friends"}</H2>
        <P>{"If someone you love sent you this section, here is what helps."}</P>
        <P>{"Believe her. She has probably been minimizing it, not exaggerating it."}</P>
        <P>
          {
            "Learn the emergency signs: soaking a pad or tampon every hour for more than two hours, fainting or nearly fainting, chest pain, breathlessness, a racing heart at rest. If you see these, help her get care, and drive or call 911."
          }
        </P>
        <P>
          {
            "Take something off the list without being asked. The errand, the late pickup, the standing at the sideline in the cold."
          }
        </P>
        <P>{"Offer to come to an appointment and take notes."}</P>
        <P>
          {
            'Do not suggest it is "just hormones," or that she should lose weight first, or that your aunt took a supplement and was fine.'
          }
        </P>
        <P>
          {
            "For daughters: heavy bleeding that starts with the very first periods is worth mentioning to a pediatrician or gynecologist, especially if a relative has a bleeding disorder, fibroids at a young age, or a long history of anemia. What a mother learns at 45 can spare a daughter twenty years."
          }
        </P>
      </section>
      <section id="judging-online-claims">
        <H2>{"How to Judge What You Read Online"}</H2>
        <P>
          {
            "Search results and chatbots can both give you a fluent, confident, and incomplete answer. Use these checks."
          }
        </P>
        <OL>
          <li>{"Does it tell you when to seek emergency care?"}</li>
          <li>{"Does it name more than one possible cause?"}</li>
          <li>{"Does it mention iron and ferritin?"}</li>
          <li>{"Does it mention pregnancy and contraception?"}</li>
          <li>{"Does it say when a biopsy is considered?"}</li>
          <li>{"Does it give you sources you can open?"}</li>
          <li>{"Is someone selling the solution it recommends?"}</li>
          <li>{'Does it promise to "balance" or "cure" without a diagnosis?'}</li>
        </OL>
        <P>
          {
            "If you ask an AI assistant about your bleeding, give it specific details, then treat the reply as a list of questions to bring to a clinician. It has not examined you, and it cannot see your lining. Do not put identifying health information into a tool unless you are comfortable with how it is stored."
          }
        </P>
        <P>
          {
            "This article should be held to the same standard. The references are listed at the end so you can check them. Where a recommendation rests on consensus or on a single study, I have tried to say so. Medical guidance changes, and if you are reading this long after it was published, ask your clinician what is new."
          }
        </P>
      </section>
      <section id="bleeding-log">
        <H2>{"A Bleeding Log You Can Copy"}</H2>
        <P>{"Copy this into a notebook or your phone. One row per day of bleeding or spotting."}</P>
        <Table
          head={[
            "Date",
            "Pads or tampons and how full",
            "Clots",
            "Flooding or night changes",
            "Pain 0 to 10",
            "What you could not do",
          ]}
          rows={[
            [
              <>{"Example: day 1"}</>,
              <>{"3 regular, half full"}</>,
              <>{"None"}</>,
              <>{"No"}</>,
              <>{"4"}</>,
              <>{"Nothing"}</>,
            ],
            [
              <>{"Example: day 2"}</>,
              <>{"7 super, soaked"}</>,
              <>{"Two, quarter size"}</>,
              <>{"Yes, 2 a.m."}</>,
              <>{"7"}</>,
              <>{"Left work early"}</>,
            ],
            [
              <>{"Example: day 3"}</>,
              <>{"5 super, soaked"}</>,
              <>{"One, smaller"}</>,
              <>{"No"}</>,
              <>{"5"}</>,
              <>{"Skipped the gym"}</>,
            ],
            [
              <>{"Example: day 4 to 8"}</>,
              <>{"3 to 4 regular"}</>,
              <>{"None"}</>,
              <>{"No"}</>,
              <>{"2"}</>,
              <>{"Nothing"}</>,
            ],
          ]}
        />
        <P>
          {
            "At the bottom of each month, write four numbers: the date it started, the number of days, the number of heavy days, and the highest number of changes in one day. After three months you will have something far more useful than memory."
          }
        </P>
        <P>
          {
            "Add one line about how you felt: energy, breath, sleep, mood. That is how you and your clinician will know whether treatment is working."
          }
        </P>
      </section>
      <section id="measuring-success">
        <H2>{"Measuring Whether Treatment Is Working"}</H2>
        <P>{"Decide what success looks like before you start. Good targets are concrete:"}</P>
        <UL>
          <li>{"I can sleep through the night on day two."}</li>
          <li>{"I change no more often than every three or four hours."}</li>
          <li>{"I have not missed work because of bleeding."}</li>
          <li>{"My ferritin has risen to the level we agreed on."}</li>
          <li>{"I can walk my usual loop without stopping."}</li>
        </UL>
        <P>
          {
            "Review them at three and six months. If the targets are met, keep going and set the next review. If they are partly met, ask about adjusting or combining treatments. If they are not met, ask whether the diagnosis is complete. Persistent bleeding despite reasonable treatment is itself a reason to look again, with hysteroscopy or a repeat sample where appropriate"
          }
          <C n={[8, 12]} />
          {"."}
        </P>
      </section>
      <section id="seasons-and-places">
        <H2>{"A Winter and Summer View From Our Two States"}</H2>
        <P>{"Living here shapes the practical side of this problem more than you might think."}</P>
        <P>
          {
            "In winter, roads close, appointments get canceled, and a heavy day can coincide with a two hour delay on I-94 or US-2. Keep your heavy day kit in the car and your prescriptions filled before a storm. If you are already anemic, shoveling heavy snow is a real exertion. Hand it off if you are breathless or dizzy."
          }
        </P>
        <P>
          {
            "In spring and fall, planting, harvest, and school schedules leave little room for procedures. Plan them ahead, and ask about recovery time so it lands in a quieter month."
          }
        </P>
        <P>
          {
            "In summer, lake days, long drives up north, and camping make access to bathrooms unpredictable. High capacity products and an honest look at how your last three cycles behaved will help you decide what to do on which day. Heat adds to lightheadedness when your blood count is low, so drink enough and rest in the shade."
          }
        </P>
        <P>
          {
            "Snowbirds who spend months in the South should carry their reports and prescriptions with them, and should ask ahead about licensing for telehealth visits, since the clinician usually needs to be licensed where you are during the visit."
          }
        </P>
        <P>
          {
            "For students of their own health in smaller communities, one more thought. It can be awkward when the ultrasound technologist is your neighbor or the pharmacist coached your child. You have the same privacy rights in a town of two thousand as in a city, and you can ask to be seen elsewhere if that would help you speak freely."
          }
        </P>
      </section>
      <section id="choose-by-priority">
        <H2>{"Choosing by Priority: Five Common Starting Points"}</H2>
        <P>
          {
            "Two women with the same ultrasound can reasonably choose different things. Here is how I would walk through the conversation from five starting points. None of these replaces the diagnosis. Each assumes the worrying causes have been checked or are being checked."
          }
        </P>
        <H3>{'"I do not want hormones"'}</H3>
        <P>
          {
            "This is a legitimate preference, and you should not have to defend it. The main non-hormonal medicines are tranexamic acid and anti-inflammatory drugs, taken around your period"
          }
          <C n={[15, 52]} />
          {
            ". Iron replaces what you lose. If there is a polyp or a fibroid inside the cavity, removing it is a hormone free fix. For fibroids elsewhere in the wall, embolization, radiofrequency ablation, and myomectomy involve no hormones. Ablation and hysterectomy are options if childbearing is complete."
          }
        </P>
        <P>
          {
            "The honest trade is that tablets taken on bleeding days usually reduce flow less than the levonorgestrel IUD"
          }
          <C n={[14, 52]} />
          {
            ". If they are enough to give you your life back, that is a success. If they are not, you have lost little by trying."
          }
        </P>
        <P>
          {
            "One clarification is worth making. Some women say they want no hormones because of fear drawn from news about menopausal hormone therapy. If that is you, ask your clinician to explain the specific risks of the specific option. A device that releases a small amount of progestogen inside the uterus is a different thing from a pill that circulates through the whole body. You may still decline, and that is fine, but decline with accurate information."
          }
        </P>
        <H3>{'"I need birth control too"'}</H3>
        <P>
          {
            "This narrows the field in a useful way. The levonorgestrel IUD treats bleeding and provides long acting contraception"
          }
          <C n={54} />
          {". Combined pills, patches, or rings can do both if your history allows estrogen"}
          <C n={[60, 18]} />
          {
            ". A permanent contraceptive procedure does not by itself treat bleeding, although some surgeons discuss combining it with ablation. The fibroid combination medicines do not count as contraception"
          }
          <C n={47} />
          {"."}
        </P>
        <H3>{'"I want the most effective thing without surgery"'}</H3>
        <P>
          {
            "For bleeding without a structural cause, or with small fibroids that do not distort the cavity, the levonorgestrel IUD is where I would start the discussion"
          }
          <C n={[8, 13]} />
          {
            ". For fibroid bleeding that an IUD cannot manage, the combination medicines showed large reductions in trials, within their time limit and safety restrictions"
          }
          <C n={[62, 63]} />
          {"."}
        </P>
        <H3>{'"I am done. I want it to stop."'}</H3>
        <P>
          {
            "If you have completed childbearing and you are exhausted, say exactly that. Compare ablation and hysterectomy side by side. Ablation is quicker to recover from, keeps the uterus, and may need to be followed by further surgery. Hysterectomy is definitive, with a longer recovery and the risks of major surgery"
          }
          <C n={16} />
          {
            ". Ask whether your uterus, cavity, age, and any adenomyosis make ablation more or less likely to succeed for you."
          }
        </P>
        <H3>{'"I might still want a pregnancy"'}</H3>
        <P>
          {
            "It happens at 45, sometimes through assisted reproduction. Say so early, because ablation is off the table, and embolization and some other procedures need careful discussion. Hysteroscopic polyp or fibroid removal and myomectomy preserve the uterus. A referral to a reproductive specialist is sensible so that bleeding treatment and fertility plans do not work against each other."
          }
        </P>
        <H3>{'"I think I am close to menopause and want to get there"'}</H3>
        <P>
          {
            'A bridge plan is reasonable: confirm the lining is healthy, replace iron, reduce flow with the least burdensome effective option, and set review dates. The risk of the bridge approach is open ended waiting. Put a limit on it. "If in six months I am still anemic or still missing work, we move to the next option."'
          }
        </P>
      </section>
      <section id="understanding-risk">
        <H2>{"Reading Risk Numbers Without Panic"}</H2>
        <P>{"Treatment conversations are full of numbers, and they are easy to misread."}</P>
        <H3>{"Relative and absolute risk"}</H3>
        <P>
          {
            '"Four times the risk" sounds alarming. Its meaning depends on where you start. In the Danish study of oral tranexamic acid, venous clots were about four times as frequent with use as without, yet the researchers estimated that about 78,500 women would need to take a five day course for one additional clot to occur'
          }
          <C n={51} />
          {
            ". Both statements are true. The second one tells you about your own odds from a single course. The first one tells you why women with other clot risks are excluded."
          }
        </P>
        <P>
          {
            "Your baseline matters. A woman with a prior clot, a clotting mutation, recent surgery, or long immobility starts from a different place than the average person in a study."
          }
        </P>
        <H3>{'"Low" is not "zero"'}</H3>
        <P>
          {"The risk of endometrial cancer in premenopausal women with heavy bleeding is low"}
          <C n={26} />
          {
            ". Low still means that some women have it, which is why persistent or changing bleeding is re-evaluated even after reassuring early results."
          }
        </P>
        <H3>{"Ask for the comparison"}</H3>
        <P>
          {
            'The most helpful question is "compared with what?" Compare a treatment with doing nothing, which also has risks: anemia, transfusion, lost work, and a diagnosis delayed. Compare one procedure with another. Ask for numbers out of 100 women when your clinician can give them, and ask them to say when they cannot.'
          }
        </P>
        <H3>{"Study populations"}</H3>
        <P>
          {
            "A result in women aged 30 with regular cycles may not apply neatly to you at 47 with fibroids. Ask who was studied."
          }
        </P>
      </section>
      <section id="normal-tests-still-bleeding">
        <H2>{"If Your Tests Are Normal and You Are Still Bleeding"}</H2>
        <P>{"This is one of the most frustrating places to be. Work through it in order."}</P>
        <OL>
          <li>
            {
              "Was the ultrasound able to see the cavity well? If not, ask about saline ultrasound or hysteroscopy"
            }
            <C n={11} />
            {"."}
          </li>
          <li>
            {"Was adenomyosis considered specifically"}
            <C n={30} />
            {"?"}
          </li>
          <li>
            {"Was the lining sampled, and was the sample adequate"}
            <C n={48} />
            {"?"}
          </li>
          <li>{"Was ferritin checked, not only hemoglobin?"}</li>
          <li>
            {
              "Has anyone asked about bleeding since your first period, or with surgery and births, to judge whether clotting tests are needed"
            }
            <C n={8} />
            {"?"}
          </li>
          <li>{"Has thyroid function been checked if you have symptoms?"}</li>
          <li>{"Has every medicine, supplement, and device been reviewed?"}</li>
          <li>{"Are you actually ovulating irregularly, as your calendar suggests?"}</li>
        </OL>
        <P>
          {
            'If all of that is done, you may well have bleeding driven by ovulation or by the lining itself. Those are real diagnoses with real treatments. "Nothing is wrong" is the wrong summary. "We have ruled out several things, and here is how we treat what is left" is the right one.'
          }
        </P>
        <P>
          {
            "If the pattern changes later, for example new bleeding between periods, earlier normal results no longer cover it. Start again."
          }
        </P>
      </section>
      <section id="watchful-waiting">
        <H2>{"Watchful Waiting Done Properly"}</H2>
        <P>
          {
            "Sometimes the right choice is to watch. A small fibroid that is not causing trouble, mild heavier periods with normal iron, or a woman who has weighed the options and wants to wait can all be reasonable. Waiting is a plan only if it has these parts:"
          }
        </P>
        <UL>
          <li>
            {"A stated diagnosis, or a clear statement of what has and has not been excluded."}
          </li>
          <li>{"A bleeding log."}</li>
          <li>{"A date to recheck blood count and ferritin."}</li>
          <li>{"A date to repeat imaging if something is being followed."}</li>
          <li>
            {
              "Specific triggers that end the waiting: bleeding between periods, soaking through hourly, falling ferritin, new pain, or growth."
            }
          </li>
          <li>{"A named person to call."}</li>
        </UL>
        <P>{"Without those, waiting is simply postponing."}</P>
      </section>
      <section id="iron-troubleshooting">
        <H2>{"Iron Trouble Shooting"}</H2>
        <P>
          {
            "If your ferritin has not risen after a few months, consider each of these with your clinician."
          }
        </P>
        <H3>{"Losses are still larger than intake"}</H3>
        <P>
          {
            "This is the most common reason. If periods are unchanged, iron is chasing a moving target. Reducing the bleeding is part of the iron plan."
          }
        </P>
        <H3>{"The tablets are not being taken"}</H3>
        <P>
          {
            "No blame here. Constipation and nausea are real. Options include a different preparation, a lower or alternate day dose"
          }
          <C n={46} />
          {
            ", taking it with a small amount of food if your clinician agrees, or moving to intravenous iron."
          }
        </P>
        <H3>{"Something is blocking absorption"}</H3>
        <P>
          {
            "Calcium, antacids, acid reducing medicines, coffee, and tea all matter. Celiac disease, inflammation of the stomach lining, and prior bariatric surgery reduce absorption"
          }
          <C n={10} />
          {"."}
        </P>
        <H3>{"There is another source of loss"}</H3>
        <P>
          {
            "Digestive bleeding, frequent blood donation, and heavy endurance training can add to menstrual losses. Ask whether evaluation of the gut is indicated"
          }
          <C n={43} />
          {
            ". If you are a regular blood donor, pause until your stores recover and you have discussed it."
          }
        </P>
        <H3>{"The test is being misread"}</H3>
        <P>
          {
            "Ferritin rises with inflammation and infection, and can look better than your true stores. A transferrin saturation helps. Very recent intravenous iron also raises ferritin, so timing of the recheck matters."
          }
        </P>
        <H3>{"After intravenous iron"}</H3>
        <P>
          {
            "Ask about follow up labs, including phosphate with certain formulations, since low phosphate can occur and causes weakness and aches. Report those symptoms."
          }
        </P>
      </section>
      <section id="conversation-scripts">
        <H2>{"Conversations Worth Practicing"}</H2>
        <P>{"Having the words ready makes it easier to ask."}</P>
        <H3>{"To the front desk"}</H3>
        <P>
          {
            '"I need an appointment for heavy menstrual bleeding. It is affecting my daily life. If there is a cancellation, I would like to be called."'
          }
        </P>
        <P>{"If you have emergency signs, do not book. Go."}</P>
        <H3>{"To your clinician at the start of the visit"}</H3>
        <P>
          {
            '"My main goal today is to find out why my periods are so heavy and to have my iron checked. I have brought three months of records."'
          }
        </P>
        <P>
          {
            "Putting the goal in the first minute keeps the visit from drifting to your blood pressure and your flu shot, important as those are."
          }
        </P>
        <H3>{"When told it is just perimenopause"}</H3>
        <P>
          {
            '"That may well be true. What else should we rule out at my age, and how will we do it?"'
          }
        </P>
        <H3>{"When a biopsy or imaging is declined"}</H3>
        <P>
          {
            '"Can you help me understand why it is not needed in my case, and what change would make you order it?"'
          }
        </P>
        <H3>{"When offered only one option"}</H3>
        <P>
          {
            '"What are the other options, including ones you do not perform yourself? Who does them?"'
          }
        </P>
        <H3>{"To your insurer"}</H3>
        <P>
          {
            '"I need to know whether this procedure code is covered, whether it needs prior authorization, which facilities are in network, and what my estimated share is. May I have a reference number for this call?"'
          }
        </P>
        <H3>{"To your employer"}</H3>
        <P>
          {
            '"I have a medical condition that sometimes needs quick restroom access and occasional schedule flexibility. What is the process for requesting an accommodation?"'
          }
        </P>
        <H3>{"To your partner"}</H3>
        <P>
          {
            '"I am dealing with something physical that is wearing me out. I am getting it checked. On the bad days, what would help most is this." Then name one specific thing.'
          }
        </P>
      </section>
      <section id="frank-answers">
        <H2>{"Common Exam Room Questions, Answered Frankly"}</H2>
        <P>
          {
            "These are the questions that tend to come out in the last two minutes of a visit, often the ones a woman most wanted to ask."
          }
        </P>
        <H3>{'"Am I making a fuss about nothing?"'}</H3>
        <P>
          {
            "No. If it is changing how you live, it is something. The worst outcome of asking is that you learn it is benign and have options you did not know about."
          }
        </P>
        <H3>{'"Is it my fault?"'}</H3>
        <P>
          {
            "No. Fibroids, adenomyosis, polyps, bleeding disorders, and the hormonal changes of the transition are not caused by a failure of willpower."
          }
        </P>
        <H3>{'"Will it hurt?"'}</H3>
        <P>
          {
            "Some tests cause cramping, and the discomfort is real. Ask what pain control is available. You deserve a plan for pain, not just a warning about it."
          }
        </P>
        <H3>{'"Can I just wait until menopause?"'}</H3>
        <P>
          {
            "You can, if the dangerous causes have been excluded, your iron is being protected, and your life is tolerable. If any of those is untrue, waiting is costing you."
          }
        </P>
        <H3>{'"Will treatment bring on menopause early?"'}</H3>
        <P>
          {
            "Most bleeding treatments do not affect the timing of menopause. Removing both ovaries does, immediately. Some medicines lower hormones temporarily while you take them."
          }
        </P>
        <H3>{'"Will I still know when I reach menopause?"'}</H3>
        <P>
          {
            "With an IUD, ablation, or hysterectomy that keeps the ovaries, periods may stop before your ovaries do. Symptoms and, in some situations, blood tests help. Ask your clinician how they will judge it."
          }
        </P>
        <H3>{'"Do I have to have my daughter in the room for this?"'}</H3>
        <P>
          {
            "No. You are entitled to private time with your clinician, even if someone drove you. Ask for it."
          }
        </P>
        <H3>{'"What would you do?"'}</H3>
        <P>
          {
            "It is a fair question. A good clinician can answer it while making clear that their priorities may differ from yours."
          }
        </P>
      </section>
      <section id="full-life">
        <H2>{"When Heavy Periods Meet a Full Life"}</H2>
        <P>
          {
            "At 45 many women are holding up more than one generation at once. Teenagers who need driving, parents who need checking on, a job at its most demanding, and a body that now has its own schedule."
          }
        </P>
        <P>
          {
            "It is common to put yourself last and to treat your own appointment as the one that can be moved. I would gently challenge that. Untreated iron deficiency makes every other responsibility harder. An hour for a blood draw can give you back far more than an hour a day of energy."
          }
        </P>
        <P>
          {
            "Make it easier on yourself. Book the blood work at the lab nearest your work. Ask whether imaging and a specialist visit can be scheduled on the same day if you have to travel. Put your follow up on the family calendar with the same weight as anyone else's."
          }
        </P>
        <P>
          {
            "If money is what stands in the way, say so. Clinicians can often sequence tests, choose lower cost options first, or point you to assistance programs, but only if they know."
          }
        </P>
        <P>
          {
            "If you are caring for someone and cannot take recovery time, that belongs in the treatment discussion too. A choice with a two day recovery and a choice with a six week recovery are different choices in a house with no backup."
          }
        </P>
      </section>
      <section id="good-first-plan">
        <H2>{"What a Good First Plan Looks Like"}</H2>
        <P>
          {
            "Here is an example of the kind of written plan I would want any woman to leave with, whoever she sees."
          }
        </P>
        <UL>
          <li>
            {
              "What we think: heavy and prolonged periods, likely related to irregular ovulation, with fibroids or polyps still to be excluded."
            }
          </li>
          <li>
            {
              "What we are checking: pregnancy test, blood count, ferritin and iron studies, TSH, pelvic ultrasound, and endometrial biopsy given age."
            }
          </li>
          <li>
            {
              "What we are doing now: iron on the agreed schedule, and a medicine for heavy days if there is no reason against it."
            }
          </li>
          <li>
            {
              "What should send you to emergency care: a pad an hour for more than two hours, fainting, chest pain, or breathlessness."
            }
          </li>
          <li>
            {
              "What should prompt a call: bleeding between periods, more than eight days of flow, side effects."
            }
          </li>
          <li>{"When we meet again: a date, with the results reviewed and options compared."}</li>
        </UL>
        <P>
          {
            "If your plan is missing several of those lines, ask for them. It is a reasonable request, and it protects both you and your clinician."
          }
        </P>
      </section>
      <section id="emergency-room">
        <H2>{"What Happens in the Emergency Room"}</H2>
        <P>
          {
            "Knowing what to expect can make it easier to go. If you arrive with very heavy bleeding, the team's first job is to make sure you are stable."
          }
        </P>
        <P>
          {
            "They will check your pulse and blood pressure, sometimes lying and standing. They will ask when the bleeding started, how fast you are soaking protection, whether you have fainted, whether you could be pregnant, and what you take, especially blood thinners. Expect a pregnancy test, a blood count, and a blood type in case you need blood. An intravenous line may be placed."
          }
        </P>
        <P>
          {
            "If you are unstable or severely anemic, you may receive fluids and a transfusion. Medicines to slow the bleeding can include intravenous estrogen, high dose hormonal regimens, or tranexamic acid, chosen around your history"
          }
          <C n={19} />
          {". Occasionally a procedure is needed to stop the bleeding."}
        </P>
        <P>
          {
            "If you are stable, you may be sent home with a short term medicine and instructions to follow up. That is not the end of the problem. The emergency department treats the flood, not the cause. Book the follow up before the week is out, and take the discharge papers with you."
          }
        </P>
        <P>
          {
            "Tell them early if you have had a clot, a stroke, breast cancer, or a bleeding disorder. These change what is safe. If you carry a written medicine list or a bleeding disorder letter, hand it over at triage."
          }
        </P>
      </section>
      <section id="anemia-before-procedures">
        <H2>{"Anemia Before Any Procedure"}</H2>
        <P>
          {
            "If a procedure or surgery is being planned and you are anemic, correcting it first is part of good care, when the situation allows. Entering surgery with more reserve can lower the chance of needing a transfusion and can make recovery easier."
          }
        </P>
        <P>{"Ask:"}</P>
        <UL>
          <li>
            {"What is my hemoglobin now, and what would you like it to be before we operate?"}
          </li>
          <li>{"Should I have intravenous iron, given the timeline?"}</li>
          <li>
            {"Would a short course of medicine to stop or reduce periods help me rebuild first?"}
          </li>
          <li>{"Which of my medicines and supplements should stop before surgery, and when?"}</li>
        </UL>
        <P>
          {
            "Fibroid combination medicines and some other hormone suppressing medicines can be used for this purpose, within their safety limits"
          }
          <C n={[62, 47]} />
          {". It is a conversation to start weeks ahead, not on the morning of surgery."}
        </P>
      </section>
      <section id="screening-and-the-rest">
        <H2>{"Do Not Skip the Rest of Your Health"}</H2>
        <P>
          {
            "A visit about periods is a chance to catch up, and 45 is a good age to do it. Ask which of these are due for you:"
          }
        </P>
        <UL>
          <li>{"Cervical screening."}</li>
          <li>
            {
              "Colorectal cancer screening, which is now commonly started at 45 for people at average risk. It matters doubly if your iron is low."
            }
          </li>
          <li>{"Breast cancer screening."}</li>
          <li>{"Blood pressure."}</li>
          <li>{"Cholesterol and blood sugar."}</li>
          <li>{"Thyroid testing if you have symptoms."}</li>
          <li>{"Vaccinations."}</li>
          <li>{"A conversation about mood and sleep."}</li>
          <li>{"A contraception review."}</li>
        </UL>
        <P>
          {
            "These do not explain heavy periods. They are the rest of you, which tends to get postponed when one loud problem takes all the attention. If weight, blood sugar, or cholesterol have been creeping, our "
          }
          <PL slug="menopause-weight-gain-michigan-wisconsin">{"menopause weight gain guide"}</PL>
          {" and our "}
          <PL slug="menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin">
            {"guide to menopause after 50"}
          </PL>
          {" describe how the transition affects heart and bone health."}
        </P>
      </section>
      <section id="treatment-myths">
        <H2>{"Myths About Treatment Itself"}</H2>
        <P>
          {
            "Women often arrive having ruled out an option because of something they heard. Here are the ones I hear most."
          }
        </P>
        <H3>{'"An IUD is only for women who have had children."'}</H3>
        <P>
          {
            "The levonorgestrel IUD can be used by women with and without prior births. Insertion may be more uncomfortable for some, so ask about pain control and about your particular anatomy."
          }
        </P>
        <H3>{'"Tranexamic acid will give me a clot."'}</H3>
        <P>
          {
            "It does raise the relative risk of venous clots, and it is not for women with a clot history or high clot risk. For a woman without those risks, the absolute risk from a single course in the Danish data was very low"
          }
          <C n={51} />
          {". Discuss your own risk factors."}
        </P>
        <H3>{'"Hormones will make me gain a lot of weight."'}</H3>
        <P>
          {
            "Individual experiences vary and some women notice bloating or appetite changes. Midlife is also a time when weight often shifts for other reasons. If you notice a change, report it and look at the whole picture before deciding."
          }
        </P>
        <H3>{'"Ablation puts you into menopause."'}</H3>
        <P>
          {
            "It does not. It treats the lining. Your ovaries carry on, and so do the other symptoms of perimenopause."
          }
        </P>
        <H3>{'"Fibroids always need surgery."'}</H3>
        <P>
          {
            "Many need nothing at all, and many that cause bleeding can be managed with medicines or less invasive procedures"
          }
          <C n={[17, 66]} />
          {"."}
        </P>
        <H3>{'"A hysterectomy means losing your ovaries."'}</H3>
        <P>
          {
            "They are separate decisions. Say clearly which organs you are and are not consenting to have removed."
          }
        </P>
        <H3>{'"If the biopsy was normal once, I never need another."'}</H3>
        <P>
          {
            "A normal result describes that sample at that time. A change in pattern, or bleeding that continues despite treatment, can justify another look"
          }
          <C n={12} />
          {"."}
        </P>
        <H3>{'"Blood builder supplements are safer than iron from the pharmacy."'}</H3>
        <P>
          {
            "Many such products contain little iron, or contain iron without clear dosing, along with other ingredients. Know how much elemental iron you are taking and why."
          }
        </P>
      </section>
      <section id="living-with-fibroids">
        <H2>{"A Closer Look at Living With Fibroids and Adenomyosis"}</H2>
        <P>{"A diagnosis is a beginning. Here is how to manage it over time."}</P>
        <H3>{"If you have fibroids and are not treating them yet"}</H3>
        <P>
          {
            "Keep a copy of the ultrasound report with the sizes and locations. That is your baseline. Ask when it should be repeated and what change would matter. Report new urinary frequency, inability to empty your bladder, constipation, a visibly enlarging abdomen, or a change in bleeding. Sudden severe pain can occur if a fibroid outgrows its blood supply, and it needs assessment."
          }
        </P>
        <H3>{"If you have adenomyosis"}</H3>
        <P>
          {
            "Pain management deserves as much attention as flow. Heat, anti-inflammatory medicines if safe, hormonal treatment, gentle movement, and pelvic floor physical therapy for the muscle guarding that long term pain can cause are all worth discussing. If pain continues between periods, ask whether endometriosis or another source should be considered, since these conditions often overlap"
          }
          <C n={4} />
          {"."}
        </P>
        <H3>{"If you have both"}</H3>
        <P>
          {
            "Combined problems are common, and they explain why a single treatment sometimes helps only partway"
          }
          <C n={4} />
          {
            ". When that happens, the response is to reassess, not to conclude that you are beyond help."
          }
        </P>
        <H3>{"Keeping your records"}</H3>
        <P>
          {
            "Ask for your ultrasound, pathology, and operative reports, and store them together. If you move, change insurance, or need care while traveling up north or out of state, they save repeat testing and prevent guesswork."
          }
        </P>
      </section>
      <section id="quick-scenarios">
        <H2>{"Eight Situations and What I Would Want You to Do"}</H2>
        <P>{"Find the closest match. These are starting points for action, not diagnoses."}</P>
        <Table
          head={["Your situation", "A sensible next step"]}
          rows={[
            [
              <>{"Periods heavier for two or three months, regular timing, feeling fine"}</>,
              <>
                {"Start a log, book a visit, check blood count and ferritin, plan an ultrasound"}
              </>,
            ],
            [
              <>{"A very late period followed by flooding"}</>,
              <>
                {
                  "Pregnancy test first, then call; go to emergency care if soaking hourly for more than two hours"
                }
              </>,
            ],
            [
              <>{"Heavy periods plus spotting between"}</>,
              <>{"Prompt evaluation including a look at the cavity and lining"}</>,
            ],
            [
              <>{"Heavy since your teens and now worse"}</>,
              <>{"Ask about von Willebrand and other bleeding disorder testing"}</>,
            ],
            [
              <>{"Heavy periods and on a blood thinner"}</>,
              <>{"Call the prescriber and a gynecologist; do not stop the medicine yourself"}</>,
            ],
            [
              <>{"Iron keeps dropping despite tablets"}</>,
              <>{"Review absorption, adherence, other blood loss, and how to reduce flow"}</>,
            ],
            [
              <>{"IUD or medicine started weeks ago, still spotting"}</>,
              <>{"Check the expected timeline, report red flags, keep the planned review"}</>,
            ],
            [
              <>{"No period for 12 months, then any bleeding"}</>,
              <>{"Call promptly for ultrasound and tissue sampling"}</>,
            ],
          ]}
        />
      </section>
      <section id="three-things">
        <H2>{"Three Things I Wish Every Woman Knew"}</H2>
        <P>
          {
            "First, your description is evidence. When you say this is different from how it used to be, you are reporting a change that no test can report for you. Say it plainly and repeat it if you need to."
          }
        </P>
        <P>
          {
            "Second, the order matters. Safety comes first, then iron, then the cause, then the treatment that fits your life. Skipping the cause to get to a remedy is how problems get missed. Skipping the iron while searching for the cause is how women stay exhausted for another year."
          }
        </P>
        <P>
          {
            "Third, you can change your mind. A woman who starts with tablets can move to an IUD. A woman who tries an IUD can have it removed. A woman who waits can stop waiting. Choosing a first step does not lock you in, and that is why it is safe to take one."
          }
        </P>
      </section>
      <section id="daily-life-questions">
        <H2>{"Heavy Periods and Exercise, Sleep, and Intimacy: Practical Questions"}</H2>
        <P>
          {
            "Women often hold these questions back because they seem small. They are not small when you live with them."
          }
        </P>
        <H3>{'"Can I work out on a heavy day?"'}</H3>
        <P>
          {
            "If you feel well and your iron and blood count are adequate, gentle to moderate movement is generally fine and may ease cramps. Skip hard efforts if you are dizzy, breathless, or soaking through quickly. Swimming is possible with a tampon or cup, although water does not stop your flow. If you train for events, tell your coach or training partner that you may need to adjust, and schedule harder sessions around your pattern when you can predict it."
          }
        </P>
        <H3>{'"Why am I so much more tired the week after?"'}</H3>
        <P>
          {
            "Your body is rebuilding after blood loss, and if your stores are low it has little to rebuild with. A ferritin is the test that explores this. Sleep lost to night changes adds to it."
          }
        </P>
        <H3>{'"Is it all right to have sex during a period like this?"'}</H3>
        <P>
          {
            "It is a personal choice and is generally safe for many couples, with attention to infection protection. Avoid it if it is painful or if you have been told to after a procedure. Bleeding that happens only after sex is a different matter and should be examined."
          }
        </P>
        <H3>{'"Can I donate blood?"'}</H3>
        <P>
          {
            "Hold off while your periods are heavy and until your iron and hemoglobin have been checked. Donation removes iron, and your body is already struggling to keep up."
          }
        </P>
        <H3>{'"Should I change my diet around my period?"'}</H3>
        <P>
          {
            "Aim for steady meals with protein and iron, enough fluid, and limited alcohol on heavy days. No food will switch off a flood, and skipping meals tends to make fatigue and lightheadedness worse."
          }
        </P>
        <H3>{'"Can I use a heating pad all day?"'}</H3>
        <P>
          {
            "Heat can help cramps. Use a moderate setting with a barrier against the skin, take breaks, and do not sleep on an electric pad. Pain that needs heat around the clock deserves to be discussed."
          }
        </P>
      </section>
      <section id="family-history">
        <H2>{"Looking After Your Daughters and Sisters"}</H2>
        <P>
          {
            "Bleeding conditions and fibroids can run in families. When you learn something at 45, share it."
          }
        </P>
        <P>
          {
            "Tell your sisters if you are diagnosed with fibroids, adenomyosis, a polyp, a lining problem, or a bleeding disorder. Tell your daughters in language suited to their age that periods that soak through, last more than a week, or keep them home from school are worth a visit. Tell your relatives if genetic testing finds an inherited cancer syndrome, because it affects their screening as well."
          }
        </P>
        <P>
          {
            "Ask older relatives what they remember. Who had a hysterectomy, and why? Who needed transfusions, or bled after having a tooth pulled? Who was always anemic? These family details can change which tests a clinician orders for you"
          }
          <C n={[8, 35]} />
          {"."}
        </P>
        <P>
          {
            "Write it down once. A single page of family bleeding and gynecologic history, kept with your own records, is a useful thing to hand on."
          }
        </P>
      </section>
      <section id="yearly-review">
        <H2>{"Questions to Revisit Each Year"}</H2>
        <P>
          {
            "Even once things are under control, the transition keeps moving. Once a year, ask yourself and your clinician:"
          }
        </P>
        <UL>
          <li>{"Has my bleeding pattern changed since last year?"}</li>
          <li>
            {"Is my treatment still the right one, and am I still within any time limit for it?"}
          </li>
          <li>{"Have I had a blood count and ferritin recently?"}</li>
          <li>{"If I have fibroids, is it time for repeat imaging?"}</li>
          <li>{"Do I still need contraception, and is my method still safe at my age?"}</li>
          <li>{"Have new health conditions or medicines changed what is safe?"}</li>
          <li>{"Am I due for cervical, breast, or colorectal screening?"}</li>
          <li>
            {"Have I gone 12 months without a period, and do I know what to report from here?"}
          </li>
        </UL>
        <P>
          {
            "A ten minute yearly check is how you avoid drifting for three years on a plan that stopped fitting after one."
          }
        </P>
      </section>
      <section id="when-to-return">
        <H2>{"When to Come Back Sooner"}</H2>
        <P>{"Do not wait for a scheduled review if any of these happen:"}</P>
        <UL>
          <li>{"Bleeding between periods or after sex that is new."}</li>
          <li>{"A return of heavy bleeding after it had improved."}</li>
          <li>{"New or worsening pelvic pain or pressure."}</li>
          <li>{"Fainting, breathlessness, or a racing heart."}</li>
          <li>{"A positive pregnancy test."}</li>
          <li>
            {"Signs of a blood clot: a swollen or painful leg, chest pain, sudden breathlessness."}
          </li>
          <li>
            {"Vision changes while taking tranexamic acid or an estrogen containing medicine."}
          </li>
          <li>{"Any bleeding after 12 months without a period."}</li>
        </UL>
        <P>
          {
            "Some of these are emergencies and belong in an emergency department. If you are unsure, call and describe exactly what is happening. A short call that turns out to be nothing is never a waste."
          }
        </P>
      </section>
      <section id="follow-through">
        <H2>{"The Visit After the Visit: Following Through"}</H2>
        <P>
          {
            "Many good plans fail quietly in the weeks after the appointment. The order is placed and the scan is never scheduled. The result posts to a portal that nobody opens. The prescription is filled once. Life takes over, the next period is a little lighter, and the whole thing slides until the month it is terrible again."
          }
        </P>
        <P>{"A few habits prevent this."}</P>
        <P>
          {
            'Before you leave, write down each thing that has to happen, who does it, and by when. "Ultrasound: I call radiology by Friday." "Biopsy: office calls me to schedule." "Iron: start tonight, recheck in ten weeks." If the office is doing the scheduling, note the date you will call if you have heard nothing.'
          }
        </P>
        <P>
          {
            "Set reminders on your phone for those dates. A reminder costs nothing and it remembers on the days you do not."
          }
        </P>
        <P>
          {
            "When results arrive, read them, and then ask someone to explain them. A result marked normal answers one question. Go back to your list of what has and has not been excluded and cross off only what that test can actually address."
          }
        </P>
        <P>
          {
            "If you are referred, confirm that the referral was received and that your records went with it. Referrals get lost between systems, especially when one clinic is in a small town and the specialist is two counties away. A two minute call can save two months."
          }
        </P>
        <P>
          {
            "If a treatment is prescribed, note the first day you take it. In three months it will be hard to remember, and your clinician will ask."
          }
        </P>
        <P>
          {
            "And if the plan is not working for your life, say so instead of quietly stopping. A schedule you cannot keep, a side effect you cannot live with, or a cost you cannot manage are all solvable problems more often than people expect. The person who prescribed the plan can only fix what they know about."
          }
        </P>
        <P>
          {
            'One last suggestion. Ask one person you trust to check in with you in a month. Not to nag, only to ask, "Did you get that scan?" Women are very good at doing this for each other and surprisingly reluctant to ask for it in return. Ask.'
          }
        </P>
      </section>
      <section id="what-improvement-looks-like">
        <H2>{"What Improvement Often Looks Like"}</H2>
        <P>
          {
            "Women sometimes expect a switch to flip. More often, improvement arrives in pieces, and it helps to know what to look for so you do not miss it."
          }
        </P>
        <P>
          {
            "The first sign is often practical. You sleep through a night you would not have slept through before. You notice at three in the afternoon that you have not thought about the restroom since lunch. The bag in the trunk stays in the trunk."
          }
        </P>
        <P>
          {
            "Energy tends to follow as iron stores refill, which is slower than most people would like. You may notice that the stairs are just stairs again, or that you have stopped chewing ice without deciding to."
          }
        </P>
        <P>
          {
            "Predictability may come last. In perimenopause, even a well treated cycle can wander. The goal is not a textbook calendar. It is bleeding that no longer runs your decisions, a lining that is known to be healthy, iron that is adequate, and a clear idea of what would send you back for another look."
          }
        </P>
        <P>
          {
            'If some of those are in place and others are not, you are partway there. Say which ones are still missing at your review. That is how the plan gets adjusted, and it is a far better conversation than "it\'s sort of better, I guess."'
          }
        </P>
        <P>
          {
            "And when you do reach the point where your period is an inconvenience rather than an event, take a moment to notice it. Many women have gone so long organizing their lives around bleeding that they have forgotten what it was like not to. Getting that space back is the whole purpose of everything in this guide."
          }
        </P>
      </section>
      <section id="how-we-help">
        <H2>{"Where Novaleo Fits, and Where It Does Not"}</H2>
        <P>
          {
            "I want to be clear about what a practice like ours can do, so that you use it for the right things."
          }
        </P>
        <P>
          {
            "Novaleo Weight and Wellness is a telehealth practice serving women in Michigan and Wisconsin. I am Kathryn Long, a board certified nurse practitioner with more than twenty years in healthcare. You can read my background on the "
          }
          <SL to="/about">{"about page"}</SL>
          {"."}
        </P>
        <P>
          {
            "What we can help with: a long, unhurried history; a review of your records; blood work including iron studies and thyroid testing; a plan for iron replacement; discussion of hormonal and non-hormonal options where appropriate after individual evaluation; attention to sleep, stress, weight, and metabolic health; and coordination of referrals. Our "
          }
          <SL to="/approach">{"approach page"}</SL>
          {" and "}
          <SL to="/services">{"services page"}</SL>
          {" describe how it works, and you can see the "}
          <SL to="/what-we-treat">{"conditions we work with"}</SL>
          {"."}
        </P>
        <P>
          {
            "What we do not do by video: pelvic examinations, ultrasound, endometrial biopsy, hysteroscopy, IUD placement, fibroid procedures, surgery, or emergency care. Heavy bleeding often needs a gynecologist, and we will say so. If your story points straight to one, go straight there. You do not need us first."
          }
        </P>
        <Cta
          heading={"Ready to sort out what your bleeding means?"}
          body={
            "Book a free assessment call. Bring your calendar, your lab results, and your questions. If you need a gynecologist more than you need us, we will tell you."
          }
        />
        <Fig
          src={img07}
          alt={
            "A gynecologist explaining a uterus model to a South Asian woman in her mid 40s in a bright office"
          }
          caption={"Ask to see where the problem is. It makes the options much easier to weigh."}
        />
        <Fig
          src={img18}
          alt={
            "A woman in her mid 40s walking with a relaxed smile on a lakeside boardwalk in Door County, Wisconsin"
          }
          caption={"The goal is not a perfect cycle. It is getting your life back."}
        />
      </section>
      <section id="faq">
        <H2>Frequently Asked Questions</H2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="text-xl md:text-2xl font-display text-primary mb-3">{f.q}</h3>
              <p className="text-lg leading-relaxed text-foreground/85">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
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
      <section id="a-note">
        <H2>{"A Note Before You Go"}</H2>
        <P>
          {
            "If you have read this far, you have probably been managing this for longer than you would like to admit. Women are very good at adapting. You learn which days to avoid, which pants to wear, how to leave a room without anyone noticing. The adapting is impressive. It can also hide how much has been taken from you."
          }
        </P>
        <P>
          {
            "After many years of listening to women, the pattern I want to interrupt is the long wait. Not because something terrible is usually hiding, but because help is usually available, and every month of flooding and fatigue is a month you do not get back."
          }
        </P>
        <P>
          {
            'So start the calendar. Ask for the ferritin. Ask what has been ruled out. Ask what can be done now. And if the first answer is "that\'s just your age," you are allowed to say, politely and firmly, that you would like a better one.'
          }
        </P>
        <P>{"With respect,"}</P>
        <P>{"Kathryn Long, NP-C"}</P>
        <H3>{"Keep reading"}</H3>
        <UL>
          <li>
            <PL slug="perimenopause-in-your-30s-michigan-wisconsin">
              {"Perimenopause in your 30s"}
            </PL>
            {", for the earlier signs of the transition."}
          </li>
          <li>
            <PL slug="hot-flashes-night-sweats-women-michigan-wisconsin">
              {"Hot flashes and night sweats"}
            </PL>
            {", if they have joined the picture."}
          </li>
          <li>
            <PL slug="menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin">
              {"Menopause after 50"}
            </PL>
            {", for what comes next, including bone and heart health."}
          </li>
          <li>
            <PL slug="hair-loss-women-35-to-55-michigan-wisconsin">
              {"Hair loss in women 35 to 55"}
            </PL>
            {", since low iron and hair shedding often travel together."}
          </li>
          <li>
            <PL slug="normal-tsh-hypothyroid-symptoms-michigan-wisconsin">
              {"Normal TSH but still exhausted"}
            </PL>
            {", for the thyroid side."}
          </li>
          <li>
            <PL slug="gut-health-hormones-women-michigan-wisconsin">{"Gut health and hormones"}</PL>
            {", if iron is hard to absorb."}
          </li>
          <li>
            <SL to="/blog">{"All articles on the blog"}</SL>
            {", or "}
            <SL to="/contact">{"contact us"}</SL>
            {" with a question."}
          </li>
        </UL>
      </section>
      <section id="references" className="border-t border-foreground/10 pt-8 mt-4 mb-8">
        <p className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-4">
          References
        </p>
        <ol className="space-y-3 text-sm text-foreground/60">
          {refs.map((r) => (
            <li key={r.n} id={`ref-${r.n}`} className="scroll-mt-24 break-words">
              <span className="font-semibold text-foreground/70">[{r.n}]</span> {r.cite}{" "}
              <em>{r.journal}</em> {r.detail}{" "}
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:underline"
              >
                View source
              </a>
            </li>
          ))}
        </ol>
        <p className="text-sm text-foreground/60 mt-6">
          Information reflects the sources cited as of December 2026. Guidelines and drug labels
          change, so confirm current details with your clinician and the original sources.
        </p>
      </section>
    </BlogLayout>
  );
}

const faqs = [
  {
    q: "Why are my periods so heavy at 45?",
    a: "The most common reason is perimenopause: ovulation becomes irregular, progesterone falls, and estrogen can stay high or swing, so the uterine lining builds up and sheds heavily. Fibroids, adenomyosis, polyps, thyroid disease, bleeding disorders, medicines such as blood thinners, a copper IUD, and, less often, precancer or cancer of the lining can also cause it, and more than one can be present. A history, blood count, ferritin, and often an ultrasound and biopsy sort them out.",
  },
  {
    q: "Why is my period so heavy all of a sudden?",
    a: "A single sudden heavy period can follow a cycle without ovulation, but it can also reflect early pregnancy loss, a polyp or fibroid, a new medicine, or a thyroid change. Take a pregnancy test if pregnancy is possible. If it repeats, or comes with faintness, breathlessness, or soaking a pad every hour for more than two hours, get care promptly or immediately.",
  },
  {
    q: "How heavy is too heavy?",
    a: "Bleeding is too heavy if it interferes with your life. Practical signs include changing protection every hour or two, doubling up, night changes, flooding, clots the size of a quarter or larger, bleeding more than eight days, and feeling weak or breathless.",
  },
  {
    q: "Are blood clots during my period normal at 45?",
    a: "Small clots can occur on heavy days. Large or frequent clots indicate that blood is being lost quickly and should be evaluated, along with your iron level.",
  },
  {
    q: "Why is my period lasting 10 days or more?",
    a: "Prolonged periods are very common during the menopausal transition, but polyps, fibroids, irregular ovulation, and lining overgrowth can also cause them. Bleeding beyond about eight days is worth discussing with a clinician, both to find the cause and to protect your iron.",
  },
  {
    q: "Is it normal to have two periods in one month at 45?",
    a: "Cycles often shorten in early perimenopause. But what looks like a second period may be bleeding between periods, which needs evaluation. Record the first day of each full flow and any other bleeding separately.",
  },
  {
    q: "Could heavy periods at 45 be cancer?",
    a: "Cancer is not the usual cause. In pooled studies of premenopausal women with abnormal bleeding, about 0.33 percent had endometrial cancer, and the figure was lower for heavy bleeding alone. Risk is higher with bleeding between periods, obesity, PCOS, long gaps between periods, tamoxifen, unopposed estrogen, or Lynch syndrome. Ask whether you need a biopsy.",
  },
  {
    q: "Do I need an endometrial biopsy at 45?",
    a: "Many U.S. clinicians follow ACOG guidance that supports biopsy as part of the first evaluation of abnormal uterine bleeding at 45 and older. UK guidance is more selective and focuses on risk features. Ask your clinician which applies to you and why.",
  },
  {
    q: "What blood tests should I ask for?",
    a: "A pregnancy test if relevant, a complete blood count, and ferritin with iron studies. Add thyroid testing if you have symptoms, and tests for bleeding disorders if you have bled heavily since your first period or have a suggestive personal or family history.",
  },
  {
    q: "Can heavy periods cause fatigue even if I am not anemic?",
    a: "Yes. Iron stores can be low before hemoglobin falls, and iron deficiency without anemia can cause fatigue, poor concentration, restless legs, and reduced exercise tolerance. Ask for a ferritin.",
  },
  {
    q: "How can I stop a heavy period?",
    a: "Do not try to stop it with leftover pills or supplements. A clinician can prescribe options such as tranexamic acid, anti-inflammatory medicine, or hormonal treatment, chosen around your risks. If you are soaking a pad an hour for more than two hours or feel faint, go to an emergency department.",
  },
  {
    q: "What is the best treatment for heavy periods in perimenopause?",
    a: "There is no single best one. The levonorgestrel IUD is among the most effective medical options. Tranexamic acid, anti-inflammatories, progestogens, and some combined pills are alternatives. Polyps and cavity fibroids are often removed, and ablation or hysterectomy are options when childbearing is complete and other treatments are not enough or not wanted.",
  },
  {
    q: "Does the Mirena IUD help heavy periods?",
    a: "Yes. It is labeled to treat heavy menstrual bleeding and performed better than usual medical treatment in a large randomized trial. Expect irregular spotting for the first three to six months, and judge it after about six months.",
  },
  {
    q: "Is tranexamic acid safe?",
    a: "It is effective and approved for cyclic heavy bleeding, but it must not be used with a history of blood clots or a high clotting risk, or with combined hormonal contraception. Stop and seek care for leg swelling, chest pain, sudden breathlessness, or vision changes.",
  },
  {
    q: "Will ibuprofen reduce my flow?",
    a: "Anti-inflammatory medicines can reduce bleeding modestly and help cramps. They carry risks for the stomach, kidneys, heart, and bleeding, so ask first, especially if you take a blood thinner or have a bleeding disorder.",
  },
  {
    q: "Can fibroids cause heavy periods even if they are small?",
    a: "Yes, if they bulge into the cavity. Location matters more than size. Ask where each fibroid is and whether it distorts the cavity.",
  },
  {
    q: "Do fibroids go away after menopause?",
    a: "They usually shrink. Since nobody can predict your final period, that alone is not a reason to live with anemia. Growth after menopause needs prompt review.",
  },
  {
    q: "What is adenomyosis?",
    a: "It is lining type tissue within the muscle wall of the uterus. It often causes heavy, painful periods and an enlarged, tender uterus. It can be suggested by a careful ultrasound or MRI.",
  },
  {
    q: "Can thyroid problems make periods heavy?",
    a: "Yes, particularly an underactive thyroid. Testing is recommended when there are signs of thyroid disease, which many women at 45 have.",
  },
  {
    q: "Can GLP-1 weight medicines affect my periods or birth control?",
    a: "Weight change can alter cycles. Tirzepatide can also reduce the effect of oral contraceptives, so its label advises a non-oral or backup method for four weeks after starting and after each dose increase. Tell your prescribers.",
  },
  {
    q: "Can stress cause heavy periods?",
    a: "Stress can disrupt ovulation, which can change timing and flow. At 45 it should not be used to explain heavy bleeding until other causes have been considered.",
  },
  {
    q: "Will hormone replacement therapy fix my heavy periods?",
    a: "Not usually. Standard menopausal hormone therapy is not designed to control perimenopausal cycles and is not contraception. If you have a uterus and take estrogen, you need adequate progestogen. Some women use a levonorgestrel IUD for the lining alongside estrogen, which is an off label use in the United States.",
  },
  {
    q: "What is endometrial ablation, and is it right at 45?",
    a: "It destroys the lining to reduce or stop periods. It is only for women who do not want a future pregnancy, contraception is still needed, the lining must be checked first, and some women need further surgery. It may help less with adenomyosis or large fibroids.",
  },
  {
    q: "Should I just have a hysterectomy?",
    a: "It is definitive and appropriate for some women. It is also major surgery. Ask which less invasive options fit, which organs would be removed, and whether your ovaries can be kept.",
  },
  {
    q: "How do I know when I have reached menopause?",
    a: "After 12 full months without a period, with no other explanation. Hormonal treatments can mask periods, so ask how to judge it if you use one. Any bleeding after menopause needs evaluation.",
  },
  {
    q: "Can I see someone by telehealth for heavy periods in Michigan or Wisconsin?",
    a: "Yes, for history, blood work, iron, many medicine discussions, and follow up, with a clinician licensed in your state. Pelvic exams, ultrasound, biopsy, IUD placement, and procedures require in person care.",
  },
  {
    q: "When should I go to the emergency room?",
    a: "If you soak at least one pad or tampon an hour for more than two hours in a row, faint or feel you might, have chest pain or shortness of breath, have a racing heart at rest, could be pregnant and are bleeding or in pain, or take a blood thinner and cannot slow the bleeding.",
  },
];

const glossary = [
  {
    term: "Abnormal uterine bleeding",
    def: "Bleeding from the uterus that differs from the usual pattern in timing, length, regularity, or amount.",
  },
  {
    term: "Adenomyosis",
    def: "Lining type tissue within the muscle wall of the uterus.",
  },
  {
    term: "Anemia",
    def: "Too little hemoglobin to carry oxygen normally.",
  },
  {
    term: "Anovulation",
    def: "A cycle in which no egg is released.",
  },
  {
    term: "Endometrial ablation",
    def: "A procedure that destroys or removes the uterine lining.",
  },
  {
    term: "Endometrial biopsy",
    def: "A small sample of the lining taken for examination.",
  },
  {
    term: "Endometrial hyperplasia",
    def: "Overgrowth of the lining, with or without abnormal cells.",
  },
  {
    term: "Endometrium",
    def: "The lining of the uterus.",
  },
  {
    term: "Ferritin",
    def: "A blood measure that reflects stored iron.",
  },
  {
    term: "Fibroid (leiomyoma)",
    def: "A benign muscle growth of the uterus.",
  },
  {
    term: "Heavy menstrual bleeding",
    def: "Blood loss that interferes with a woman's quality of life.",
  },
  {
    term: "Hysterectomy",
    def: "Surgical removal of the uterus.",
  },
  {
    term: "Hysteroscopy",
    def: "Looking inside the uterus with a thin camera.",
  },
  {
    term: "Levonorgestrel IUD",
    def: "A device in the uterus that releases a progestogen.",
  },
  {
    term: "Menorrhagia",
    def: "An older term for heavy menstrual bleeding.",
  },
  {
    term: "Myomectomy",
    def: "Surgical removal of fibroids, keeping the uterus.",
  },
  {
    term: "Perimenopause",
    def: "The years of changing cycles before the final period, plus the first year after it.",
  },
  {
    term: "Polyp",
    def: "A soft overgrowth of the lining.",
  },
  {
    term: "Progestogen",
    def: "Progesterone and medicines that act like it.",
  },
  {
    term: "Tranexamic acid",
    def: "A non-hormonal medicine that slows the breakdown of clots.",
  },
  {
    term: "Uterine artery embolization",
    def: "Blocking blood supply to fibroids through a catheter.",
  },
  {
    term: "Von Willebrand disease",
    def: "A common inherited bleeding disorder.",
  },
];

const refs = [
  {
    n: 1,
    cite: 'Paramsothy P, Harlow SD, Greendale GA, et al. "Bleeding patterns during the menopausal transition in the multi-ethnic Study of Women\'s Health Across the Nation (SWAN): a prospective cohort study."',
    journal: "BJOG.",
    detail: "2014;121(12):1564-73.",
    href: "https://pubmed.ncbi.nlm.nih.gov/24735184/",
  },
  {
    n: 2,
    cite: 'Hale GE, Zhao X, Hughes CL, et al. "Endocrine features of menstrual cycles in middle and late reproductive age and the menopausal transition classified according to the Staging of Reproductive Aging Workshop (STRAW) staging system."',
    journal: "J Clin Endocrinol Metab.",
    detail: "2007;92(8):3060-7.",
    href: "https://pubmed.ncbi.nlm.nih.gov/17550960/",
  },
  {
    n: 3,
    cite: 'Baird DD, Dunson DB, Hill MC, et al. "High cumulative incidence of uterine leiomyoma in black and white women: ultrasound evidence."',
    journal: "Am J Obstet Gynecol.",
    detail: "2003;188(1):100-7.",
    href: "https://pubmed.ncbi.nlm.nih.gov/12548202/",
  },
  {
    n: 4,
    cite: 'Chapron C, Vannuccini S, Santulli P, et al. "Diagnosing adenomyosis: an integrated clinical and imaging approach."',
    journal: "Hum Reprod Update.",
    detail: "2020;26(3):392-411.",
    href: "https://pubmed.ncbi.nlm.nih.gov/32097456/",
  },
  {
    n: 5,
    cite: 'American Association of Gynecologic Laparoscopists. "AAGL practice report: practice guidelines for the diagnosis and management of endometrial polyps."',
    journal: "J Minim Invasive Gynecol.",
    detail: "2012;19(1):3-10.",
    href: "https://pubmed.ncbi.nlm.nih.gov/22196255/",
  },
  {
    n: 6,
    cite: 'Munro MG, Critchley HO, Broder MS, et al. "FIGO classification system (PALM-COEIN) for causes of abnormal uterine bleeding in nongravid women of reproductive age."',
    journal: "Int J Gynaecol Obstet.",
    detail: "2011;113(1):3-13.",
    href: "https://pubmed.ncbi.nlm.nih.gov/21345435/",
  },
  {
    n: 7,
    cite: 'Munro MG, Critchley HOD, Fraser IS, et al. "The two FIGO systems for normal and abnormal uterine bleeding symptoms and classification of causes of abnormal uterine bleeding in the reproductive years: 2018 revisions."',
    journal: "Int J Gynaecol Obstet.",
    detail: "2018;143(3):393-408.",
    href: "https://pubmed.ncbi.nlm.nih.gov/30198563/",
  },
  {
    n: 8,
    cite: 'National Institute for Health and Care Excellence. "Heavy menstrual bleeding: assessment and management" (NICE guideline NG88).',
    journal: "NICE.",
    detail: "Last updated July 2026.",
    href: "https://www.nice.org.uk/guidance/ng88",
  },
  {
    n: 9,
    cite: 'Cleveland Clinic Consult QD. "New guidance supports dual assessment methods for postmenopausal bleeding" (summary of the April 2026 ACOG Clinical Practice Update).',
    journal: "Consult QD.",
    detail: "2026.",
    href: "https://consultqd.clevelandclinic.org/new-guidance-supports-dual-assessment-methods-for-postmenopausal-bleeding",
  },
  {
    n: 10,
    cite: 'Auerbach M, DeLoughery TG, Tirnauer JS. "Iron Deficiency in Adults: A Review."',
    journal: "JAMA.",
    detail: "2025;333(20):1813-1823.",
    href: "https://pubmed.ncbi.nlm.nih.gov/40159291/",
  },
  {
    n: 11,
    cite: 'Soguktas S, Cogendez E, Kayatas SE, et al. "Comparison of saline infusion sonohysterography and hysteroscopy in diagnosis of premenopausal women with abnormal uterine bleeding."',
    journal: "Eur J Obstet Gynecol Reprod Biol.",
    detail: "2012;161(1):66-70.",
    href: "https://pubmed.ncbi.nlm.nih.gov/22154668/",
  },
  {
    n: 12,
    cite: 'Committee on Practice Bulletins, Gynecology. "Practice bulletin no. 128: diagnosis of abnormal uterine bleeding in reproductive-aged women."',
    journal: "Obstet Gynecol.",
    detail: "2012;120(1):197-206.",
    href: "https://pubmed.ncbi.nlm.nih.gov/22914421/",
  },
  {
    n: 13,
    cite: 'Gupta J, Kai J, Middleton L, et al. "Levonorgestrel intrauterine system versus medical therapy for menorrhagia."',
    journal: "N Engl J Med.",
    detail: "2013;368(2):128-37.",
    href: "https://pubmed.ncbi.nlm.nih.gov/23301731/",
  },
  {
    n: 14,
    cite: 'Bofill Rodriguez M, Dias S, Jordan V, et al. "Interventions for heavy menstrual bleeding; overview of Cochrane reviews and network meta-analysis."',
    journal: "Cochrane Database Syst Rev.",
    detail: "2022;5(5):CD013180.",
    href: "https://pubmed.ncbi.nlm.nih.gov/35638592/",
  },
  {
    n: 15,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Tranexamic acid tablets.",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5a52dad-e328-48f2-9182-4df46f5572ef",
  },
  {
    n: 16,
    cite: 'Bofill Rodriguez M, Lethaby A, Fergusson RJ. "Endometrial resection and ablation versus hysterectomy for heavy menstrual bleeding."',
    journal: "Cochrane Database Syst Rev.",
    detail: "2021;2(2):CD000329.",
    href: "https://pubmed.ncbi.nlm.nih.gov/33619722/",
  },
  {
    n: 17,
    cite: 'Daniels J, Middleton LJ, Cheed V, et al. "Uterine artery embolisation versus myomectomy for premenopausal women with uterine fibroids wishing to avoid hysterectomy: the FEMME RCT."',
    journal: "Health Technol Assess.",
    detail: "2022;26(22):1-74.",
    href: "https://pubmed.ncbi.nlm.nih.gov/35435818/",
  },
  {
    n: 18,
    cite: 'Whitburn S, McNamee K, Boerma C, et al. "Hormonal contraception in perimenopausal women."',
    journal: "Best Pract Res Clin Obstet Gynaecol.",
    detail: "2025;103:102655.",
    href: "https://pubmed.ncbi.nlm.nih.gov/40934603/",
  },
  {
    n: 19,
    cite: '"ACOG committee opinion no. 557: Management of acute abnormal uterine bleeding in nonpregnant reproductive-aged women."',
    journal: "Obstet Gynecol.",
    detail: "2013;121(4):891-896.",
    href: "https://pubmed.ncbi.nlm.nih.gov/23635706/",
  },
  {
    n: 20,
    cite: 'Clarke MA, Long BJ, Del Mar Morillo A, et al. "Association of Endometrial Cancer Risk With Postmenopausal Bleeding in Women: A Systematic Review and Meta-analysis."',
    journal: "JAMA Intern Med.",
    detail: "2018;178(9):1210-1222.",
    href: "https://pubmed.ncbi.nlm.nih.gov/30083701/",
  },
  {
    n: 21,
    cite: 'Hallberg L, Högdahl AM, Nilsson L, et al. "Menstrual blood loss--a population study. Variation at different ages and attempts to define normality."',
    journal: "Acta Obstet Gynecol Scand.",
    detail: "1966;45(3):320-51.",
    href: "https://pubmed.ncbi.nlm.nih.gov/5922481/",
  },
  {
    n: 22,
    cite: 'Calaf J, Cancelo MJ, Andeyro M, et al. "Development and Psychometric Validation of a Screening Questionnaire to Detect Excessive Menstrual Blood Loss That Interferes in Quality of Life: The SAMANTA Questionnaire."',
    journal: "J Womens Health (Larchmt).",
    detail: "2020;29(7):1021-1031.",
    href: "https://pubmed.ncbi.nlm.nih.gov/32580622/",
  },
  {
    n: 23,
    cite: 'Centers for Disease Control and Prevention. "About Heavy Menstrual Bleeding."',
    journal: "CDC.gov.",
    detail: "Accessed December 2026.",
    href: "https://www.cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html",
  },
  {
    n: 24,
    cite: 'Higham JM, O\'Brien PM, Shaw RW. "Assessment of menstrual blood loss using a pictorial chart."',
    journal: "Br J Obstet Gynaecol.",
    detail: "1990;97(8):734-9.",
    href: "https://pubmed.ncbi.nlm.nih.gov/2400752/",
  },
  {
    n: 25,
    cite: 'Harlow SD, Gass M, Hall JE, et al. "Executive summary of the Stages of Reproductive Aging Workshop + 10: addressing the unfinished agenda of staging reproductive aging."',
    journal: "J Clin Endocrinol Metab.",
    detail: "2012;97(4):1159-68.",
    href: "https://pubmed.ncbi.nlm.nih.gov/22344196/",
  },
  {
    n: 26,
    cite: 'Pennant ME, Mehta R, Moody P, et al. "Premenopausal abnormal uterine bleeding and risk of endometrial cancer."',
    journal: "BJOG.",
    detail: "2017;124(3):404-411.",
    href: "https://pubmed.ncbi.nlm.nih.gov/27766759/",
  },
  {
    n: 27,
    cite: 'Côté I, Jacobs P, Cumming D. "Work loss associated with increased menstrual loss in the United States."',
    journal: "Obstet Gynecol.",
    detail: "2002;100(4):683-7.",
    href: "https://pubmed.ncbi.nlm.nih.gov/12383534/",
  },
  {
    n: 28,
    cite: 'U.S. Food and Drug Administration. "Laparoscopic Power Morcellators."',
    journal: "FDA.gov.",
    detail: "Accessed December 2026.",
    href: "https://www.fda.gov/medical-devices/surgery-devices/laparoscopic-power-morcellators",
  },
  {
    n: 29,
    cite: 'Wang MH, Chen JH, Qi XY, et al. "Global prevalence of adenomyosis and endometriosis: a systematic review and meta-analysis."',
    journal: "Reprod Biol Endocrinol.",
    detail: "2025;23(1):148.",
    href: "https://pubmed.ncbi.nlm.nih.gov/41257733/",
  },
  {
    n: 30,
    cite: 'Harmsen MJ, Van den Bosch T, de Leeuw RA, et al. "Consensus on revised definitions of Morphological Uterus Sonographic Assessment (MUSA) features of adenomyosis: results of modified Delphi procedure."',
    journal: "Ultrasound Obstet Gynecol.",
    detail: "2022;60(1):118-131.",
    href: "https://pubmed.ncbi.nlm.nih.gov/34587658/",
  },
  {
    n: 31,
    cite: 'Dason ES, Maxim M, Sanders A, et al. "Guideline No. 437: Diagnosis and Management of Adenomyosis."',
    journal: "J Obstet Gynaecol Can.",
    detail: "2023;45(6):417-429.e1.",
    href: "https://pubmed.ncbi.nlm.nih.gov/37244746/",
  },
  {
    n: 32,
    cite: 'NewYork-Presbyterian. "PCOS Has a New Name: What PMOS Means."',
    journal: "Health Matters.",
    detail: "2026.",
    href: "https://www.nyp.org/healthmatters/pcos-has-a-new-name-what-pmos-means",
  },
  {
    n: 33,
    cite: 'Shankar M, Lee CA, Sabin CA, et al. "von Willebrand disease in women with menorrhagia: a systematic review."',
    journal: "BJOG.",
    detail: "2004;111(7):734-40.",
    href: "https://pubmed.ncbi.nlm.nih.gov/15198765/",
  },
  {
    n: 34,
    cite: 'Connell NT, Flood VH, Brignardello-Petersen R, et al. "ASH ISTH NHF WFH 2021 guidelines on the management of von Willebrand disease."',
    journal: "Blood Adv.",
    detail: "2021;5(1):301-325.",
    href: "https://pubmed.ncbi.nlm.nih.gov/33570647/",
  },
  {
    n: 35,
    cite: 'Kalvehalli Kashinath S, Kouides PA. "The diagnosis, natural history, and management of von Willebrand disease in women in the age of guidelines."',
    journal: "Expert Rev Hematol.",
    detail: "2023;16(6):435-450.",
    href: "https://pubmed.ncbi.nlm.nih.gov/36609196/",
  },
  {
    n: 36,
    cite: 'Samuelson Bannow BT, Chi V, Sochacki P, et al. "Heavy menstrual bleeding in women on oral anticoagulants."',
    journal: "Thromb Res.",
    detail: "2021;197:114-119.",
    href: "https://pubmed.ncbi.nlm.nih.gov/33212377/",
  },
  {
    n: 37,
    cite: 'Quon S, Ma LIJ, Tsang P. "Heavy menstrual bleeding with direct oral anticoagulants and vitamin K antagonists: a systematic review and meta-analysis."',
    journal: "Blood Coagul Fibrinolysis.",
    detail: "2027;38(1):74-83.",
    href: "https://pubmed.ncbi.nlm.nih.gov/42895317/",
  },
  {
    n: 38,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Xarelto (rivaroxaban).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d0e105f6-28f3-45ee-83bd-7d458835242b",
  },
  {
    n: 39,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Paragard (intrauterine copper contraceptive).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5ea7ce51-b87a-485e-b841-99466a07a4b2",
  },
  {
    n: 40,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Zepbound (tirzepatide).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b",
  },
  {
    n: 41,
    cite: 'Güngör Semiz G, Hekimsoy Z. "Menstrual Cycle Characteristics in Women With and Without Thyroid Disease."',
    journal: "Cureus.",
    detail: "2024;16(6):e62724.",
    href: "https://pubmed.ncbi.nlm.nih.gov/39036195/",
  },
  {
    n: 42,
    cite: "National Institute for Health and Care Excellence. NG88 update information (withdrawal of the recommendation against routine serum ferritin testing).",
    journal: "NICE.",
    detail: "July 2026.",
    href: "https://www.nice.org.uk/guidance/ng88/chapter/update-information",
  },
  {
    n: 43,
    cite: 'Ko CW, Siddique SM, Patel A, et al. "AGA Clinical Practice Guidelines on the Gastrointestinal Evaluation of Iron Deficiency Anemia."',
    journal: "Gastroenterology.",
    detail: "2020;159(3):1085-1094.",
    href: "https://pubmed.ncbi.nlm.nih.gov/32810434/",
  },
  {
    n: 44,
    cite: 'Vaucher P, Druais PL, Waldvogel S, et al. "Effect of iron supplementation on fatigue in nonanemic menstruating women with low ferritin: a randomized controlled trial."',
    journal: "CMAJ.",
    detail: "2012;184(11):1247-54.",
    href: "https://pubmed.ncbi.nlm.nih.gov/22777991/",
  },
  {
    n: 45,
    cite: 'Winkelman JW, Berkowski JA, DelRosso LM, et al. "Treatment of restless legs syndrome and periodic limb movement disorder: an American Academy of Sleep Medicine clinical practice guideline."',
    journal: "J Clin Sleep Med.",
    detail: "2025;21(1):137-152.",
    href: "https://pubmed.ncbi.nlm.nih.gov/39324694/",
  },
  {
    n: 46,
    cite: 'Stoffel NU, Cercamondi CI, Brittenham G, et al. "Iron absorption from oral iron supplements given on consecutive versus alternate days and as single morning doses versus twice-daily split dosing in iron-depleted women: two open-label, randomised controlled trials."',
    journal: "Lancet Haematol.",
    detail: "2017;4(11):e524-e533.",
    href: "https://pubmed.ncbi.nlm.nih.gov/29032957/",
  },
  {
    n: 47,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Myfembree (relugolix, estradiol, norethindrone acetate).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fc3feb73-cc84-43a8-aa32-b262460495e8",
  },
  {
    n: 48,
    cite: 'Dijkhuizen FP, Mol BW, Brölmann HA, et al. "The accuracy of endometrial sampling in the diagnosis of patients with endometrial carcinoma and hyperplasia: a meta-analysis."',
    journal: "Cancer.",
    detail: "2000;89(8):1765-72.",
    href: "https://pubmed.ncbi.nlm.nih.gov/11042572/",
  },
  {
    n: 49,
    cite: 'Lukes AS, Moore KA, Muse KN, et al. "Tranexamic acid treatment for heavy menstrual bleeding: a randomized controlled trial."',
    journal: "Obstet Gynecol.",
    detail: "2010;116(4):865-875.",
    href: "https://pubmed.ncbi.nlm.nih.gov/20859150/",
  },
  {
    n: 50,
    cite: 'Bryant-Smith AC, Lethaby A, Farquhar C, et al. "Antifibrinolytics for heavy menstrual bleeding."',
    journal: "Cochrane Database Syst Rev.",
    detail: "2018;4(4):CD000249.",
    href: "https://pubmed.ncbi.nlm.nih.gov/29656433/",
  },
  {
    n: 51,
    cite: 'Meaidi A, Mørch L, Torp-Pedersen C, et al. "Oral tranexamic acid and thrombosis risk in women."',
    journal: "EClinicalMedicine.",
    detail: "2021;35:100882.",
    href: "https://pubmed.ncbi.nlm.nih.gov/34124632/",
  },
  {
    n: 52,
    cite: 'Bofill Rodriguez M, Lethaby A, Farquhar C. "Non-steroidal anti-inflammatory drugs for heavy menstrual bleeding."',
    journal: "Cochrane Database Syst Rev.",
    detail: "2019;9(9):CD000400.",
    href: "https://pubmed.ncbi.nlm.nih.gov/31535715/",
  },
  {
    n: 53,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Mefenamic acid capsules.",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d15733a9-d5fd-4d5f-86ce-e7ed8c706c7f",
  },
  {
    n: 54,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Mirena (levonorgestrel-releasing intrauterine system).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dcbd6aa2-b3fa-479a-a676-56ea742962fc",
  },
  {
    n: 55,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Liletta (levonorgestrel-releasing intrauterine system).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=aaf0eb2a-f88a-4f26-a445-0fd30176c326",
  },
  {
    n: 56,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Norethindrone acetate tablets.",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2f39b608-cc62-4ff0-a52a-bc3343275269",
  },
  {
    n: 57,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Provera (medroxyprogesterone acetate).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a586be28-96af-4fed-a13f-9b94fd4c7405",
  },
  {
    n: 58,
    cite: 'Bofill Rodriguez M, Lethaby A, Low C, et al. "Cyclical progestogens for heavy menstrual bleeding."',
    journal: "Cochrane Database Syst Rev.",
    detail: "2019;8(8):CD001016.",
    href: "https://pubmed.ncbi.nlm.nih.gov/31425626/",
  },
  {
    n: 59,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Prometrium (progesterone capsules).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1cf237ff-c4f8-4faa-a7aa-77599c856889",
  },
  {
    n: 60,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Natazia (estradiol valerate and dienogest).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02c91fba-9c47-43ef-ac78-e82369798834",
  },
  {
    n: 61,
    cite: 'Fraser IS, Jensen J, Schaefers M, et al. "Normalization of blood loss in women with heavy menstrual bleeding treated with an oral contraceptive containing estradiol valerate/dienogest."',
    journal: "Contraception.",
    detail: "2012;86(2):96-101.",
    href: "https://pubmed.ncbi.nlm.nih.gov/22240178/",
  },
  {
    n: 62,
    cite: 'Al-Hendy A, Lukes AS, Poindexter AN, et al. "Treatment of Uterine Fibroid Symptoms with Relugolix Combination Therapy."',
    journal: "N Engl J Med.",
    detail: "2021;384(7):630-642.",
    href: "https://pubmed.ncbi.nlm.nih.gov/33596357/",
  },
  {
    n: 63,
    cite: 'Schlaff WD, Ackerman RT, Al-Hendy A, et al. "Elagolix for Heavy Menstrual Bleeding in Women with Uterine Fibroids."',
    journal: "N Engl J Med.",
    detail: "2020;382(4):328-340.",
    href: "https://pubmed.ncbi.nlm.nih.gov/31971678/",
  },
  {
    n: 64,
    cite: "U.S. National Library of Medicine. DailyMed prescribing information: Oriahnn (elagolix, estradiol, norethindrone acetate).",
    journal: "DailyMed.",
    detail: "Accessed December 2026.",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=99f6eee7-7e52-6999-7eb8-488d06dd1710",
  },
  {
    n: 65,
    cite: 'Donnez J, Taylor HS, Stewart EA, et al. "Linzagolix with and without hormonal add-back therapy for the treatment of symptomatic uterine fibroids: two randomised, placebo-controlled, phase 3 trials."',
    journal: "Lancet.",
    detail: "2022;400(10356):896-907.",
    href: "https://pubmed.ncbi.nlm.nih.gov/36116480/",
  },
  {
    n: 66,
    cite: 'Chen I, Berman JM, Balk EM, et al. "Radiofrequency Ablation for the Treatment of Uterine Fibroids: A Systematic Review and Meta-Analysis by the AAGL Practice Committee."',
    journal: "J Minim Invasive Gynecol.",
    detail: "2025;32(1):74-91.",
    href: "https://pubmed.ncbi.nlm.nih.gov/39277104/",
  },
  {
    n: 67,
    cite: 'U.S. Food and Drug Administration. "HHS Advances Women\'s Health, Removes Misleading FDA Warnings on Hormone Replacement Therapy" (press announcement).',
    journal: "FDA.gov.",
    detail: "2025.",
    href: "https://www.fda.gov/news-events/press-announcements/hhs-advances-womens-health-removes-misleading-fda-warnings-hormone-replacement-therapy",
  },
  {
    n: 68,
    cite: "KFF. Primary care health professional shortage areas (HPSAs), by state. Data from the Health Resources and Services Administration as of December 31, 2025.",
    journal: "KFF State Health Facts.",
    detail: "Accessed December 2026.",
    href: "https://www.kff.org/other/state-indicator/primary-care-health-professional-shortage-areas-hpsas/",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
