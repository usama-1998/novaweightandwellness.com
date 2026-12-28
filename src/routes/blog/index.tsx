import { createFileRoute, Link } from "@tanstack/react-router";
import thyroidHeroImg from "@/assets/blog/thyroid-hero-michigan-wisconsin-woman.jpg";
import heroImg from "@/assets/blog/hero-fatigued-woman.jpg";
import wiHeroImg from "@/assets/blog/wisconsin-hero-fatigue.jpg";
import ozempicHeroImg from "@/assets/blog/ozempic-hero-michigan-woman.jpg";
import perimenopauseHeroImg from "@/assets/blog/perimenopause-hero-kitchen.webp";
import bhrtHeroImg from "@/assets/blog/bhrt-hero-consultation.webp";
import sleepAnxietyHeroImg from "@/assets/blog/sleep-anxiety-hero-3am-awake.webp";
import pcosHeroImg from "@/assets/blog/pcos-hero-confident-woman-30s.webp";
import brainFogHeroImg from "@/assets/blog/brain-fog-hero-woman-office.webp";
import citiesHeroImg from "@/assets/blog/medical-weight-loss-hormone-therapy-michigan-wisconsin-hero.webp";
import hotFlashHeroImg from "@/assets/blog/hot-flashes-night-sweats-hero-woman-awake-michigan.webp";
import menopauseHeroImg from "@/assets/blog/menopause-after-50-hero-woman-michigan-kitchen.webp";
import hairLossHeroImg from "@/assets/blog/hair-loss-hero-woman-michigan-kitchen.webp";
import menopauseWeightGainHeroImg from "@/assets/blog/menopause-weight-gain-hero.webp";
import mrtHeroImg from "@/assets/blog/mrt-food-sensitivity-hero.webp";
import mucosalHeroImg from "@/assets/blog/mucosal-barrier-hero.webp";
import gutHealthHeroImg from "@/assets/blog/gut-health-hero-woman-michigan-kitchen.webp";
import cortisolHeroImg from "@/assets/blog/cortisol-burnout-hero-michigan-woman-evening.jpg";
import functionalMedicineLegitHeroImg from "@/assets/blog/functional-medicine-legit-hero-woman-laptop-grand-rapids-kitchen-evening.webp";
import peptidesHeroImg from "@/assets/blog/peptides-bpc-157-hero-woman-phone-kitchen-grand-rapids.webp";
import heavyPeriodsHeroImg from "@/assets/blog/heavy-periods-45-hero-woman-bedroom-winter-grand-rapids-michigan.webp";
import { Clock, ArrowRight, Calendar } from "lucide-react";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://novaweightandwellness.com/blog" }],
    meta: [
      {
        title: "Blog | Functional Medicine Insights | Novaleo",
      },
      {
        name: "description",
        content:
          "Expert articles on hormone health, weight resistance & metabolic wellness for women in MI & WI. Written by Kathryn Long, NP-C.",
      },
      {
        property: "og:title",
        content: "Blog | Functional Medicine Insights | Novaleo",
      },
      {
        property: "og:description",
        content:
          "Expert functional medicine insights for women in their 40s and 50s. Hormone health, metabolic wellness, and root-cause solutions.",
      },
      { property: "og:url", content: "https://novaweightandwellness.com/blog" },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://novaweightandwellness.com/og-image-v6.jpg",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Blog | Functional Medicine Insights | Novaleo" },
      {
        name: "twitter:description",
        content:
          "Expert articles on hormone health, weight resistance & metabolic wellness for women in MI & WI.",
      },
      { name: "twitter:image", content: "https://novaweightandwellness.com/og-image-v6.jpg" },
    ],
  }),
  component: BlogIndex,
});

const articles = [
  {
    slug: "why-are-my-periods-so-heavy-at-45-michigan-wisconsin",
    title: "Why Are My Periods So Heavy at 45? A Complete Guide for Women in Michigan and Wisconsin",
    excerpt:
      "Flooding, clots, or periods that last ten days at 45? A fully referenced guide for Michigan and Wisconsin women on the causes of heavy periods, the tests to ask for, every treatment option, iron deficiency, and when to get emergency care.",
    image: heavyPeriodsHeroImg,
    imageAlt:
      "Woman in her mid 40s sitting on the edge of a bed in a Grand Rapids, Michigan home on a snowy morning with a hand resting on her lower abdomen",
    category: "Perimenopause & Period Health",
    date: "December 28, 2026",
    readTime: "107 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "peptides-bpc-157-safety-women-michigan-wisconsin",
    title: "Are Peptides Like BPC-157 Safe? An Honest Guide for Women in Michigan and Wisconsin",
    excerpt:
      "BPC-157 and other wellness peptides are everywhere in midlife women's feeds. A fully referenced guide for Michigan and Wisconsin women: what the animal and human evidence really shows, what the 2026 FDA and HHS decisions mean, what Michigan and Wisconsin pharmacy law requires, how to verify a prescriber and pharmacy, and what works instead for joint pain, sleep, and energy.",
    image: peptidesHeroImg,
    imageAlt:
      "Woman in her late 40s at a kitchen table in a Grand Rapids, Michigan home on a cold autumn morning, scrolling on her phone with a skeptical expression",
    category: "Peptides & Wellness Trends",
    date: "December 10, 2026",
    readTime: "121 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "functional-medicine-legit-evidence-women-michigan-wisconsin",
    title:
      "Is Functional Medicine Legit? An Honest, Evidence-Based Answer for Women in Michigan and Wisconsin",
    excerpt:
      "Is functional medicine a scam or the real thing? A candid, fully referenced guide for Michigan and Wisconsin women: what the studies show, which tests and diagnoses hold up and which do not, what it costs, how to verify a license, and seven questions to ask any practice before you pay.",
    image: functionalMedicineLegitHeroImg,
    imageAlt:
      "Woman in her late 40s at a kitchen table in a Grand Rapids, Michigan home at dusk, reading about functional medicine on her laptop with a thoughtful, skeptical expression",
    category: "Functional Medicine Explained",
    date: "November 16, 2026",
    readTime: "118 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "menopause-postmenopause-weight-bones-heart-hot-flashes-michigan-wisconsin",
    title: "Menopause After 50: Why Your Weight, Bones, Heart, and Sleep Change, and What Actually Helps",
    excerpt:
      "Told you are 'through it' but your waistline, sleep, and cholesterol say otherwise? A clinician's guide for Michigan and Wisconsin women to weight, bone density, heart health, hot flashes, and sleep after menopause, with the 2025 and 2026 guidelines and FDA changes explained.",
    image: menopauseHeroImg,
    imageAlt: "Woman in her early 50s in a Michigan kitchen reading about menopause health on a snowy morning",
    category: "Menopause & Postmenopause",
    date: "October 14, 2026",
    readTime: "125 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "hot-flashes-night-sweats-women-michigan-wisconsin",
    title:
      "Hot Flashes and Night Sweats: The Complete Evidence-Based Guide for Women in Michigan and Wisconsin",
    excerpt:
      "Why hot flashes and night sweats happen, how long they really last, how Michigan and Wisconsin seasons change the picture, when night sweats are not menopause, and every treatment option from CBT and hypnosis to hormone therapy and new non-hormonal drugs, graded by evidence.",
    image: hotFlashHeroImg,
    imageAlt:
      "Woman in her late 40s sitting on the edge of her bed at night in a Michigan lake house, flushed and awake with a night sweat",
    category: "Hot Flashes & Menopause",
    date: "October 9, 2026",
    readTime: "70 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "hair-loss-women-35-to-55-michigan-wisconsin",
    title:
      "Why Is My Hair Thinning? A Root-Cause Guide to Hair Loss in Women 35 to 55 in Michigan and Wisconsin",
    excerpt:
      "A thinning part, more hair in the shower, or a ponytail that keeps shrinking? A deeply sourced guide to shedding versus pattern loss, iron and thyroid, midlife hormones, GLP-1 shedding, and evidence-based treatment for women in Michigan and Wisconsin.",
    image: hairLossHeroImg,
    imageAlt:
      "Woman in Michigan noticing hair thinning at her temple in a bright kitchen on an autumn morning",
    category: "Hair & Scalp Health",
    date: "September 29, 2026",
    readTime: "61 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "menopause-weight-gain-michigan-wisconsin",
    title: "Why Am I Gaining Weight After Menopause? The Real Reasons and What Actually Works",
    excerpt:
      "Menopause weight gain explained honestly: fat redistribution, muscle loss, insulin resistance, bone density, and heart health. A root-cause guide for postmenopausal women in Michigan and Wisconsin.",
    image: menopauseWeightGainHeroImg,
    imageAlt:
      "Confident woman in her 50s in a Michigan kitchen after menopause, holding a mug of tea in morning light",
    category: "Menopause & Metabolic Health",
    date: "September 22, 2026",
    readTime: "79 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "food-sensitivity-testing-mrt-michigan-wisconsin-women",
    title:
      "Why 'Healthy' Foods Might Be Making You Sick: The Honest Guide to MRT Food Sensitivity Testing",
    excerpt:
      "Bloating, joint pain, brain fog, and weight resistance from 'healthy' foods? An honest, evidence-based guide to the MRT (Mediator Release Test) and LEAP protocol for women in Michigan and Wisconsin, including why IgG testing fails.",
    image: mrtHeroImg,
    imageAlt:
      "Thoughtful woman in Michigan preparing a fresh meal while considering food sensitivity testing and elimination diet options",
    category: "Gut Health & Nutrition",
    date: "September 17, 2026",
    readTime: "54 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "leaky-gut-mucosal-barrier-test-michigan-wisconsin-women",
    title:
      "Leaky Gut Is Real, But Most Tests for It Aren't: The Honest Guide to the Mucosal Barrier Assessment",
    excerpt:
      "An honest, evidence-based guide to intestinal permeability, why standard GI testing misses it, the serum zonulin controversy, and how the saliva-based Mucosal Barrier Assessment works for women in Michigan and Wisconsin.",
    image: mucosalHeroImg,
    imageAlt:
      "Michigan woman reflecting on chronic digestive and autoimmune symptoms while considering mucosal barrier testing",
    category: "Gut Health & Functional Medicine",
    date: "September 15, 2026",
    readTime: "54 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "cortisol-hpa-axis-burnout-michigan-wisconsin-women",
    title:
      "Why Am I Wired But Exhausted All the Time? The Hidden Cortisol and HPA-Axis Dysfunction Driving Burnout in Michigan and Wisconsin Women",
    excerpt:
      "Exhausted all day but wide awake at 3am? An evidence-based functional medicine guide to cortisol dysregulation, HPA-axis burnout, and root-cause recovery for women in Michigan and Wisconsin.",
    image: cortisolHeroImg,
    imageAlt:
      "Professional woman in Michigan sitting at her home desk in the evening, hand pressed to her chest, looking exhausted yet unable to relax",
    category: "Stress, Cortisol & Burnout",
    date: "September 9, 2026",
    readTime: "112 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "gut-health-hormones-women-michigan-wisconsin",
    title:
      "Why Am I Bloated, Foggy, and Exhausted Even Though My Gut 'Seems Fine'? The Complete Gut Health Guide for Women in Michigan and Wisconsin",
    excerpt:
      "Bloated, foggy, reacting to wine and cheese you never used to react to, and told your gut is 'fine'? A comprehensive, honestly sourced guide to dysbiosis, leaky gut, the estrobolome, SIBO, and GI-MAP testing for women in Michigan and Wisconsin.",
    image: gutHealthHeroImg,
    imageAlt:
      "Thoughtful woman in a Michigan kitchen in morning light, hand resting on her stomach, thinking about her gut health",
    category: "Gut Health & Hormones",
    date: "September 1, 2026",
    readTime: "105 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "normal-tsh-hypothyroid-symptoms-michigan-wisconsin",
    title: "My TSH is 'Normal' But I'm Freezing, Losing Hair, and Exhausted: Why Standard Thyroid Tests Fail Women in Their 30s & 40s",
    excerpt:
      "Freezing, losing hair, and gaining weight despite normal TSH labs? An authoritative functional medicine guide to full thyroid panels, T4 to T3 conversion, and Hashimoto's for women in Michigan and Wisconsin.",
    image: thyroidHeroImg,
    imageAlt: "Thoughtful woman in Michigan sitting near a window reflecting on thyroid health and vitality",
    category: "Thyroid & Autoimmunity",
    date: "August 20, 2026",
    readTime: "58 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "medical-weight-loss-hormone-therapy-michigan-wisconsin-cities",
    title: "Medical Weight Loss and Hormone Therapy in Michigan & Wisconsin: The Complete City-by-City Guide",
    excerpt:
      "See how medical weight loss and hormone therapy reach every Michigan and Wisconsin city, from Grand Rapids to Madison, plus smaller towns and rural communities. Find your city inside.",
    image: citiesHeroImg,
    imageAlt: "Medical weight loss and hormone therapy available across Michigan and Wisconsin",
    category: "Telehealth & Access",
    date: "August 12, 2026",
    readTime: "44 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "perimenopause-brain-fog-memory-michigan-wisconsin",
    title: "Why Can't I Remember Anything Anymore? Perimenopausal Brain Fog vs. Something More Serious",
    excerpt:
      "Losing words mid-sentence, forgetting why you walked into a room, secretly worried it's early dementia? An honest guide to perimenopausal brain fog, the real science behind it, and when memory changes actually warrant further evaluation. For women in Michigan and Wisconsin.",
    image: brainFogHeroImg,
    imageAlt: "Woman in Michigan experiencing perimenopause brain fog at work, pausing thoughtfully at her desk",
    category: "Cognitive Health & Perimenopause",
    date: "August 7, 2026",
    readTime: "44 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "pcos-weight-resistance-women-30s-michigan-wisconsin",
    title: "PCOS in Your 30s: Why Weight Loss Feels Impossible and What Actually Helps",
    excerpt:
      "Diagnosed years ago and never properly managed, or never diagnosed at all? A root-cause guide to PCOS, insulin resistance, and weight resistance for women in their 30s in Michigan and Wisconsin.",
    image: pcosHeroImg,
    imageAlt: "Confident woman in her 30s in Wisconsin managing PCOS and weight resistance in her everyday life",
    category: "PCOS & Insulin Resistance",
    date: "July 29, 2026",
    readTime: "32 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "hormonal-sleep-anxiety-women-michigan-wisconsin",
    title: "Why Can't I Sleep Anymore? The Hormonal Reason Behind Sleepless Nights and New Anxiety",
    excerpt:
      "Waking up at 3am with a racing heart? New anxiety that feels different from anything before? An honest guide to the hormonal mechanics behind sleep disruption and anxiety in your late 30s and 40s, for women in Michigan and Wisconsin.",
    image: sleepAnxietyHeroImg,
    imageAlt: "Woman in Michigan awake at 3am with hormonal sleep disruption, checking the clock beside her bed",
    category: "Sleep & Anxiety",
    date: "July 28, 2026",
    readTime: "47 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "bioidentical-hormone-therapy-guide-michigan-wisconsin",
    title: "The Complete Guide to Bioidentical Hormone Therapy: Risks, Benefits, and What Actually Happens",
    excerpt:
      "Considering BHRT? An honest, thoroughly sourced guide covering what the 2002 WHI study actually found (and got wrong), delivery methods compared, who is and isn't a good candidate, and what to expect. For women in Michigan and Wisconsin.",
    image: bhrtHeroImg,
    imageAlt: "Woman in Michigan discussing bioidentical hormone therapy options with her provider during a calm telehealth consultation",
    category: "Hormone Therapy",
    date: "July 27, 2026",
    readTime: "31 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "perimenopause-in-your-30s-michigan-wisconsin",
    title: "Perimenopause Isn't Just an Over-40 Thing: The Complete Guide for Women in Their Mid-30s",
    excerpt:
      "Think you're too young for perimenopause at 35? You're not. A decade-by-decade guide to early perimenopause symptoms, why doctors miss it in your 30s, and what to do now instead of waiting five years for answers.",
    image: perimenopauseHeroImg,
    imageAlt: "Woman in her mid-30s in Michigan noticing early perimenopause symptoms",
    category: "Perimenopause & Hormones",
    date: "July 24, 2026",
    readTime: "31 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "ozempic-not-working-michigan-wisconsin-women",
    title: "Why Am I Not Losing Weight on Ozempic? A Functional Medicine Perspective for Michigan and Wisconsin Women",
    excerpt:
      "Ozempic plateau? Discover the 6 root causes your doctor isn't checking, including thyroid dysfunction, perimenopause hormones, insulin resistance, muscle loss, and nutrient depletion. A comprehensive functional medicine guide for women in Michigan and Wisconsin.",
    image: ozempicHeroImg,
    imageAlt: "Woman in her 40s in Michigan considering weight loss options including Ozempic, sitting contemplatively at her kitchen table",
    category: "GLP-1 & Weight Loss",
    date: "July 23, 2026",
    readTime: "32 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "the-ultimate-guide-to-hormones-and-weight-resistance-over-40",
    title: "The Ultimate Guide to Hormones and Weight Resistance Over 40",
    excerpt:
      "Struggling with weight gain, exhaustion, and brain fog over 40? This comprehensive 6000-word guide breaks down the root causes of weight resistance and how to fix your hormones.",
    image: heroImg,
    imageAlt: "Woman over 40 looking thoughtful while holding a cup of tea",
    category: "Functional Medicine",
    date: "July 14, 2026",
    readTime: "25 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "gaining-weight-exhausted-after-40-wisconsin-women",
    title: "Gaining Weight and Exhausted After 40? What Every Wisconsin Woman Needs to Know",
    excerpt:
      "Wisconsin women over 40: struggling with exhaustion, stubborn weight, and brain fog? Discover why your labs say 'normal' but you feel terrible, and what functional medicine can do about it.",
    image: wiHeroImg,
    imageAlt:
      "Wisconsin woman experiencing fatigue and brain fog at her home desk during a grey winter day",
    category: "Functional Medicine",
    date: "July 11, 2025",
    readTime: "24 min read",
    author: "Kathryn Long, NP-C",
  },
  {
    slug: "why-michigan-women-over-40-cant-lose-weight-feel-exhausted",
    title: "Why Can't I Lose Weight in My 40s? (And Why You're Always Tired)",
    excerpt:
      "Struggling with weight gain, fatigue, and brain fog in your 40s or 50s? Learn why your doctor's 'normal' labs might be missing the real problem, and what functional medicine can do about it.",
    image: heroImg,
    imageAlt: "Professional woman experiencing afternoon fatigue at her desk",
    category: "Functional Medicine",
    date: "July 3, 2025",
    readTime: "22 min read",
    author: "Kathryn Long, NP-C",
  },
];

function BlogIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Novaleo Weight & Wellness Blog",
            description:
              "Expert articles on functional medicine, hormone health, and metabolic wellness for women in Michigan.",
            url: "https://novaweightandwellness.com/blog",
            publisher: {
              "@type": "Organization",
              name: "Novaleo Weight & Wellness",
              url: "https://novaweightandwellness.com",
            },
          }),
        }}
      />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20 md:py-28">
        <div className="container-prose text-center">
          <div className="eyebrow mb-4 text-secondary" style={{ opacity: 1 }}>
            Novaleo Blog
          </div>
          <h1 className="text-4xl md:text-6xl text-primary-foreground leading-tight">
            Insights for Women Who Want <em className="not-italic text-secondary">Real Answers</em>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-primary-foreground/75 max-w-2xl mx-auto leading-relaxed">
            Expert articles on functional medicine, hormones, metabolic health, and root-cause
            wellness. Written by Kathryn Long, NP-C for professional women in Michigan and
            Wisconsin.
          </p>
        </div>
      </section>

      {/* Featured pillar guides */}
      <section className="py-12 border-b border-border">
        <div className="container-prose">
          <h2 className="text-3xl md:text-4xl text-primary">Start here: pillar guides</h2>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Three guides that anchor the site. Each one links to the matching service page, so a
            reader can move from learning to booking without guessing which service fits.
          </p>
          <div className="mt-6 grid md:grid-cols-3 gap-5">
            <Link to="/blog/normal-tsh-hypothyroid-symptoms-michigan-wisconsin" className="rounded-xl border border-border bg-card p-6 hover:border-secondary transition-colors">
              <h3 className="text-xl text-primary">Thyroid</h3>
              <p className="mt-2 text-sm text-muted-foreground">When TSH is normal but you still feel exhausted.</p>
            </Link>
            <Link to="/blog/bioidentical-hormone-therapy-guide-michigan-wisconsin" className="rounded-xl border border-border bg-card p-6 hover:border-secondary transition-colors">
              <h3 className="text-xl text-primary">Hormone therapy</h3>
              <p className="mt-2 text-sm text-muted-foreground">Risks, benefits, delivery methods, and candidacy.</p>
            </Link>
            <Link to="/blog/the-ultimate-guide-to-hormones-and-weight-resistance-over-40" className="rounded-xl border border-border bg-card p-6 hover:border-secondary transition-colors">
              <h3 className="text-xl text-primary">Hormones and weight resistance over 40</h3>
              <p className="mt-2 text-sm text-muted-foreground">The root causes of weight resistance, and how to fix them.</p>
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Browse by topic: Thyroid &amp; Autoimmunity · Telehealth &amp; Access · Cognitive Health &amp; Perimenopause ·
            PCOS &amp; Insulin Resistance · Sleep &amp; Anxiety · Hormone Therapy · Perimenopause &amp; Hormones ·
            GLP-1 &amp; Weight Loss · Hot Flashes &amp; Menopause · Menopause &amp; Postmenopause · Hair &amp; Scalp Health · Menopause &amp; Metabolic Health · Gut Health &amp; Nutrition · Gut Health &amp; Functional Medicine · Gut Health &amp; Hormones · Stress, Cortisol &amp; Burnout · Functional Medicine · Peptides &amp; Wellness Trends · Perimenopause &amp; Period Health. All 22 articles below are listed, newest first.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 md:py-24">
        <div className="container-prose">
          <div className="grid gap-10 md:gap-12">
            {articles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}` as any}
                className="group grid md:grid-cols-2 gap-8 items-center bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500"
                    width={800}
                    height={500}
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-10 md:pl-2">
                  <span className="inline-block text-xs font-semibold tracking-widest uppercase text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <h2 className="mt-4 text-2xl md:text-3xl leading-snug text-primary group-hover:text-secondary transition-colors duration-300">
                    {article.title}
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{article.excerpt}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {article.readTime}
                    </span>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-primary font-semibold group-hover:text-secondary transition-colors">
                    Read Article{" "}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/60 border-y border-border py-16 md:py-20">
        <div className="container-prose text-center">
          <h2 className="text-3xl md:text-4xl text-primary">Ready to Find Real Answers?</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            If you're a Michigan or Wisconsin woman struggling with fatigue, weight resistance, or
            hormonal symptoms, let's talk. Your free assessment call is the first step.
          </p>
          <div className="mt-8">
            <Link to="/book-free-assessment-call" className="btn-gold text-base">
              Book Free Assessment Call <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
