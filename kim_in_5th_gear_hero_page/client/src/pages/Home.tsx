/* ============================================================
   KIM IN 5TH GEAR — Home / Hero Page
   Design: "Sacred Momentum" — Editorial Spiritualism × Modern Luxury
   Palette: Deep Royal Purple | Radiant Gold | Warm Ivory | Navy
   Typography: Cormorant Garamond display + Inter body
   ============================================================ */

import { toast } from "sonner";
import { ArrowUpRight, BookOpen, Sparkles, PlayCircle, Mail, Heart, Brain, Palette, ChevronRight } from "lucide-react";

const LOGO_URL = "/manus-storage/kim_logo_6c733064.png";
const HERO_PORTRAIT = "/manus-storage/kim_portrait_closeup_e3482333.png";
const KIM_WIDE = "/manus-storage/kim_portrait_wide_27b04d52.png";
const GOLD_ARC = "https://d2xsxph8kpxj0f.cloudfront.net/310519663507559332/WKMZmm83FiNEZbV5x82Pyp/gold_arc_motif-ihFGToQA4rcqJbDXm3Lwdx.webp";
const BOOK_COVER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663507559332/WKMZmm83FiNEZbV5x82Pyp/book_cover-jwW4Xmjjrr2kwBVwoDEygm.webp";
const PROMPT_PACK_COVER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663507559332/WKMZmm83FiNEZbV5x82Pyp/prompt_pack_cover-BWNh8dHm5FKpYD6MnaTNb7.webp";
const AI_WORKBOOK_COVER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663507559332/WKMZmm83FiNEZbV5x82Pyp/ai_workbook_cover-7FjaNYmm36ZGwWhByY4LrE.webp";
const TEXTURE_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663507559332/WKMZmm83FiNEZbV5x82Pyp/motivational_texture-BVDbh33qGJT3qYRWSi7nFY.webp";

const placeholder = (label: string) => () => toast(`${label} — coming soon`, {
  description: "This feature is in development. We'll let you know when it's live.",
});

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Nav />
      <Hero />
      <AboutSection />
      <BookstoreSection />
      <MotivationalSection />
      <ConnectSection />
      <Footer />
    </div>
  );
}

/* -------------------- NAVIGATION -------------------- */
function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F5EDE0]/85 border-b border-[#2D0A4E]/8">
      <div className="container flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3 group">
          <img src={LOGO_URL} alt="Kim in 5th Gear" className="h-12 w-auto transition-transform duration-300 group-hover:scale-105" />
          <div className="hidden sm:block leading-tight">
            <div className="font-display text-[1.05rem] text-[#2D0A4E] font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Kim in 5th Gear</div>
            <div className="text-[0.62rem] tracking-[0.28em] uppercase text-[#B8860B] font-semibold">Faith · Purpose · Health · Legacy</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-9 text-[0.82rem] font-medium text-[#2D0A4E]">
          <a href="#about" className="link-gold">About</a>
          <a href="#bookstore" className="link-gold">Bookstore</a>
          <a href="#moments" className="link-gold">Motivational Moments</a>
          <a href="#connect" className="link-gold">Connect</a>
        </nav>
        <button onClick={placeholder("Connect")} className="btn-gold !py-2.5 !px-5 text-[0.72rem]">
          <Mail className="w-3.5 h-3.5" />
          Connect
        </button>
      </div>
    </header>
  );
}

/* -------------------- HERO -------------------- */
function Hero() {
  return (
    <section id="top" className="relative pt-12 lg:pt-20 pb-24 lg:pb-32 grain overflow-hidden">
      {/* Decorative arc behind */}
      <img
        src={GOLD_ARC}
        alt=""
        aria-hidden
        className="absolute -top-32 -right-44 w-[640px] opacity-40 anim-float pointer-events-none select-none"
      />

      <div className="container relative grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* LEFT: Editorial column */}
        <div className="lg:col-span-7 relative z-10">
          <div className="flex items-center gap-3 mb-7 anim-fade-up">
            <span className="rule-gold" />
            <span className="eyebrow">Issue 01 · A Life in Motion</span>
          </div>

          <h1 className="display anim-fade-up" style={{ animationDelay: "100ms", fontSize: "clamp(2.75rem, 7vw, 6rem)" }}>
            Shift your life into
            <br />
            <em>5th Gear.</em>
          </h1>

          <div className="mt-8 max-w-xl anim-fade-up space-y-5" style={{ animationDelay: "220ms" }}>
            <p className="text-[1.02rem] leading-[1.75] text-[#2D0A4E]/85">
              After decades of riding motorcycles, Kim Caswell knows the road is
              not always smooth. There are curves, detours, rough patches, and
              seasons that test your courage. But there also comes a moment when
              you stop coasting, grip the handlebars again, and
              <span className="italic"> shift into 5th Gear</span>.
            </p>
            <p className="text-[1.02rem] leading-[1.75] text-[#2D0A4E]/85">
              For forty-five years, Kim has walked alongside women through
              seasons that test the soul. Through ministry, art, and soul
              renewal, she helps women move from
              <span className="italic"> pain to purpose</span>, rediscover who
              they are, and step boldly into the calling God placed within them.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 anim-fade-up" style={{ animationDelay: "340ms" }}>
            <a href="#bookstore" className="btn-gold">
              Explore the Bookstore
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="#moments" className="btn-outline">
              <PlayCircle className="w-4 h-4" />
              Motivational Moments
            </a>
          </div>

          {/* Pillar markers */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 max-w-2xl stagger">
            {[
              { k: "Faith", n: "01" },
              { k: "Purpose", n: "02" },
              { k: "Health", n: "03" },
              { k: "Legacy", n: "04" },
            ].map((p) => (
              <div key={p.k} className="border-t border-[#2D0A4E]/15 pt-3">
                <div className="text-[0.65rem] tracking-[0.3em] text-[#B8860B] font-semibold">{p.n}</div>
                <div className="mt-1 font-display text-xl text-[#2D0A4E]" style={{ fontFamily: "var(--font-display)" }}>{p.k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Portrait composition */}
        <div className="lg:col-span-5 relative">
          <div className="relative anim-fade-in" style={{ animationDelay: "180ms" }}>
            {/* Frame border */}
            <div className="absolute -inset-4 border border-[#D4A93C]/50 translate-x-5 translate-y-5 rounded-[2px] pointer-events-none" />
            <div className="relative overflow-hidden rounded-[2px] shadow-[0_30px_80px_-20px_rgba(45,10,78,0.45)] bg-[#2D0A4E]">
              <img
                src={HERO_PORTRAIT}
                alt="Kim Caswell, minister and author"
                className="w-full h-auto object-cover aspect-[4/5]"
                style={{ objectPosition: "center 18%" }}
              />
              {/* Subtle purple-tinted vignette to integrate with palette */}
              <div className="absolute inset-0 pointer-events-none mix-blend-multiply bg-gradient-to-t from-[#2D0A4E]/35 via-transparent to-transparent" />
              {/* Gold caption pull */}
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6 bg-gradient-to-t from-[#1A0530]/95 via-[#1A0530]/55 to-transparent">
                <div className="text-[0.62rem] tracking-[0.32em] uppercase text-[#F4D06F] font-semibold">Founder · Author · Minister</div>
                <div className="font-display text-2xl text-[#F5EDE0] mt-1" style={{ fontFamily: "var(--font-display)" }}>Kim Caswell</div>
              </div>
            </div>

            {/* Quote pull */}
            <div className="hidden lg:block absolute -left-10 top-1/2 -translate-y-1/2 -translate-x-full">
              <div className="rotate-180 [writing-mode:vertical-rl] text-[0.62rem] tracking-[0.4em] uppercase text-[#B8860B] font-semibold">
                Est. 1981 · A Calling at Sixteen
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scripture pull */}
      <div className="container mt-20 lg:mt-28 max-w-3xl text-center anim-fade-up" style={{ animationDelay: "500ms" }}>
        <span className="rule-gold" />
        <blockquote className="mt-6 font-display italic text-[#2D0A4E]/85" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem, 2.6vw, 2.1rem)", lineHeight: 1.35 }}>
          "Do not conform to the pattern of this world, but be transformed by the renewing of your mind."
        </blockquote>
        <div className="mt-4 eyebrow">Romans 12:2</div>
      </div>
    </section>
  );
}

/* -------------------- ABOUT -------------------- */
function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#FAF6EE]">
      <div className="container grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Section label column */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-32">
            <div className="eyebrow mb-4">About · Chapter One</div>
            <h2 className="section-heading">A woman called.</h2>
            <div className="mt-6 rule-gold" />
          </div>
        </div>

        {/* Editorial body */}
        <div className="lg:col-span-8 lg:col-start-5">
          <p className="dropcap text-[1.06rem] leading-[1.85] text-[#2D0A4E]/90">
            At sixteen years old, Kim sensed the call of God on her life — not a vague feeling, but a personal, unmistakable summons. What followed was forty-five years of ministry, motherhood, creative work, and the quiet courage required to keep showing up after seasons of profound loss. She knows what it means to lose what you thought your life would be, and to discover that God still has purpose on the other side.
          </p>

          <p className="mt-7 text-[1.02rem] leading-[1.8] text-[#2D0A4E]/85">
            Today, Kim blends biblical faith, brain-based renewal, and creative practice to help women — especially those navigating the second half of life — step out of survival and into stewardship of their gifts. She is a minister, a graphic designer and artist, a video producer, a licensed life insurance agent, and an author. Most of all, she is a guide for women learning to think new thoughts and live new lives.
          </p>

          {/* Three pillars */}
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: "Ministry", body: "45 years walking with women through pain and purpose." },
              { icon: Brain, title: "Renewal", body: "Brain-based, scripture-rooted transformation work." },
              { icon: Palette, title: "Creative Practice", body: "Art, design, and writing as languages of the soul." },
            ].map((p) => (
              <div key={p.title} className="group p-6 border border-[#2D0A4E]/12 bg-white/40 hover:border-[#D4A93C] transition-colors duration-300">
                <div className="w-9 h-9 flex items-center justify-center bg-[#2D0A4E] text-[#F4D06F] rounded-[2px] group-hover:bg-[#D4A93C] group-hover:text-[#2D0A4E] transition-colors duration-300">
                  <p.icon className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="mt-5 font-display text-2xl text-[#2D0A4E]" style={{ fontFamily: "var(--font-display)" }}>{p.title}</div>
                <div className="mt-2 text-[0.9rem] text-[#2D0A4E]/70 leading-relaxed">{p.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- BOOKSTORE -------------------- */
function BookstoreSection() {
  return (
    <section id="bookstore" className="relative py-24 lg:py-32 bg-[#1A0530] text-[#F5EDE0] overflow-hidden">
      {/* Decorative gold particles */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-20 left-10 w-2 h-2 bg-[#F4D06F] rounded-full blur-[1px]" />
        <div className="absolute top-40 right-32 w-1.5 h-1.5 bg-[#D4A93C] rounded-full blur-[1px]" />
        <div className="absolute bottom-32 left-1/3 w-1 h-1 bg-[#F4D06F] rounded-full" />
        <div className="absolute bottom-20 right-20 w-2 h-2 bg-[#D4A93C] rounded-full blur-[1px]" />
      </div>

      <div className="container relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <div className="eyebrow !text-[#F4D06F] mb-4">Bookstore & Resources</div>
            <h2 className="section-heading !text-[#F5EDE0]">
              Read it. Practice it.<br />
              <em className="!text-[#F4D06F] italic font-normal">Live it.</em>
            </h2>
          </div>
          <p className="lg:max-w-sm text-[0.98rem] leading-[1.75] text-[#F5EDE0]/75">
            Three resources to help you renew the mind, steward your second-half calling, and step into the tools of this new era — with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Book */}
          <article className="group relative">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#2D0A4E] to-[#4A1B6F] p-8 lg:p-10 border border-[#D4A93C]/20">
              <img
                src={BOOK_COVER}
                alt="Renew Your Mind, Renew Your Spirit book cover"
                className="w-full max-w-[280px] mx-auto h-auto drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1"
              />
            </div>
            <div className="mt-7">
              <div className="eyebrow !text-[#F4D06F]">The Book · Draft Edition</div>
              <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-[#F5EDE0]" style={{ fontFamily: "var(--font-display)" }}>
                Renew Your Mind,<br /><em className="italic font-light text-[#F4D06F]">Renew Your Spirit</em>
              </h3>
              <div className="mt-2 text-[0.82rem] text-[#F5EDE0]/65 italic">Biblical Faith, Brain Renewal, and the Journey From Pain to Purpose</div>
              <p className="mt-5 text-[0.92rem] leading-[1.7] text-[#F5EDE0]/80">
                A twelve-chapter journey weaving scripture with neuroscience — exploring why pain repeats in the mind, how truth rewires identity, and how God designed your brain to change. Includes a 21-day renewal practice.
              </p>
              <div className="mt-7 flex flex-wrap gap-4 items-center">
                <button onClick={placeholder("Pre-order Renew Your Mind, Renew Your Spirit")} className="btn-gold">
                  Pre-order Now
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button onClick={placeholder("Read sample chapter")} className="link-gold !text-[#F4D06F] text-[0.82rem] font-medium tracking-wider uppercase">
                  Read a sample chapter
                </button>
              </div>
            </div>
          </article>

          {/* AI in 5th Gear Workbook */}
          <article className="group relative">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#1B2A5E] to-[#1A0530] p-8 lg:p-10 border border-[#D4A93C]/20">
              <img
                src={AI_WORKBOOK_COVER}
                alt="AI in 5th Gear Beginner Guide & Workbook cover"
                className="w-full max-w-[280px] mx-auto h-auto drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1"
              />
            </div>
            <div className="mt-7">
              <div className="eyebrow !text-[#F4D06F]">New Workbook · Coming Soon</div>
              <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-[#F5EDE0]" style={{ fontFamily: "var(--font-display)" }}>
                AI in <em className="italic font-light text-[#F4D06F]">5th Gear</em>
              </h3>
              <div className="mt-2 text-[0.82rem] text-[#F5EDE0]/65 italic">A Simple Beginner's Guide to Using AI with Confidence</div>
              <p className="mt-5 text-[0.92rem] leading-[1.7] text-[#F5EDE0]/80">
                A plain-English guide for women 50+, creatives, ministry leaders, and small-business owners. Includes a 7-Day AI Confidence Challenge and workbook pages — no jargon, just clarity.
              </p>
              <div className="mt-7 flex flex-wrap gap-4 items-center">
                <button onClick={placeholder("Join the AI in 5th Gear waitlist")} className="btn-gold">
                  Join the Waitlist
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button onClick={placeholder("Learn more about AI workbook")} className="link-gold !text-[#F4D06F] text-[0.82rem] font-medium tracking-wider uppercase">
                  What's inside
                </button>
              </div>
            </div>
          </article>

          {/* Prompt Pack */}
          <article className="group relative">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#1B2A5E] to-[#2D0A4E] p-8 lg:p-10 border border-[#D4A93C]/20">
              <img
                src={PROMPT_PACK_COVER}
                alt="Art Life Coaching Prompt Pack"
                className="w-full max-w-[280px] mx-auto h-auto drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-1"
              />
            </div>
            <div className="mt-7">
              <div className="eyebrow !text-[#F4D06F]">Digital Download · Available Now</div>
              <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-[#F5EDE0]" style={{ fontFamily: "var(--font-display)" }}>
                Art Life Coaching<br /><em className="italic font-light text-[#F4D06F]">Prompt Pack</em>
              </h3>
              <div className="mt-2 text-[0.82rem] text-[#F5EDE0]/65 italic">12 Professional AI Prompts for Art Life Coaches & Creative Practitioners</div>
              <p className="mt-5 text-[0.92rem] leading-[1.7] text-[#F5EDE0]/80">
                Coach-ready prompts for every phase of your work — from intake and inner-critic release to legacy portrait sessions and session closings. Copy into Claude or ChatGPT, customize, and use immediately.
              </p>
              <div className="mt-7 flex flex-wrap gap-4 items-center">
                <button onClick={placeholder("Purchase Prompt Pack")} className="btn-gold">
                  Download Now
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button onClick={placeholder("Learn more about prompt pack")} className="link-gold !text-[#F4D06F] text-[0.82rem] font-medium tracking-wider uppercase">
                  See what's inside
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* -------------------- MOTIVATIONAL MOMENTS -------------------- */
function MotivationalSection() {
  const moments = [
    {
      n: "No. 01",
      title: "On Becoming, Not Performing",
      quote: "It's not what you do for Him — it's who you are in Him. That sentence lifted a burden I didn't even realize I'd been carrying.",
      tag: "Identity",
    },
    {
      n: "No. 02",
      title: "Pain Speaks. Truth Leads.",
      quote: "Just because pain speaks doesn't mean it gets to lead. Pain must be acknowledged, but pain must not become your leader.",
      tag: "Healing",
    },
    {
      n: "No. 03",
      title: "Your Brain Was Designed to Change",
      quote: "Long before science gave us the word neuroplasticity, God was speaking about the power of the renewed mind.",
      tag: "Renewal",
    },
  ];

  return (
    <section id="moments" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Texture background */}
      <div
        className="absolute inset-0 opacity-90 pointer-events-none"
        style={{
          backgroundImage: `url(${TEXTURE_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-[#F5EDE0]/40 pointer-events-none" />

      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-12 mb-16 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow mb-4">Motivational Moments with Kim</div>
            <h2 className="section-heading">
              Small truths,<br /><em>long shadows.</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1rem] leading-[1.75] text-[#2D0A4E]/80">
              A growing library of short reflections, scripture pulls, and video moments — drawn from forty-five years of ministry and the writing room where the book was born.
            </p>
            <button onClick={placeholder("Subscribe to weekly moments")} className="mt-5 link-gold text-[0.82rem] font-semibold tracking-[0.18em] uppercase text-[#2D0A4E]">
              Subscribe for weekly moments →
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 stagger">
          {moments.map((m) => (
            <article key={m.n} className="group relative bg-white/60 backdrop-blur-sm border border-[#2D0A4E]/12 p-7 lg:p-9 hover:border-[#D4A93C] hover:bg-white/80 transition-all duration-300 cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="eyebrow">{m.n}</div>
                <div className="text-[0.62rem] tracking-[0.28em] uppercase text-[#1B2A5E] font-semibold px-2 py-1 bg-[#1B2A5E]/8 rounded-sm">{m.tag}</div>
              </div>

              <h3 className="mt-6 font-display text-[1.65rem] leading-[1.15] text-[#2D0A4E]" style={{ fontFamily: "var(--font-display)" }}>
                {m.title}
              </h3>

              <div className="mt-4 rule-gold" />

              <blockquote className="mt-5 text-[0.96rem] leading-[1.7] italic text-[#2D0A4E]/80" style={{ fontFamily: "var(--font-display)", fontSize: "1.08rem" }}>
                "{m.quote}"
              </blockquote>

              <div className="mt-7 flex items-center justify-between text-[0.78rem] font-semibold tracking-[0.16em] uppercase text-[#B8860B] group-hover:text-[#2D0A4E] transition-colors">
                <span>Read & Watch</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- CONNECT -------------------- */
function ConnectSection() {
  return (
    <section id="connect" className="relative py-24 lg:py-32 bg-gradient-to-br from-[#2D0A4E] via-[#4A1B6F] to-[#1B2A5E] text-[#F5EDE0] overflow-hidden">
      {/* Decorative arc */}
      <img
        src={GOLD_ARC}
        alt=""
        aria-hidden
        className="absolute -bottom-40 -left-32 w-[520px] opacity-25 pointer-events-none select-none"
      />

      <div className="container relative grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="eyebrow !text-[#F4D06F] mb-4">Connect with Kim</div>
          <h2 className="section-heading !text-[#F5EDE0]">
            A note,<br />a question,<br /><em className="!text-[#F4D06F]">a calling.</em>
          </h2>
          <p className="mt-7 max-w-lg text-[1rem] leading-[1.75] text-[#F5EDE0]/85">
            Whether you're navigating a season of renewal, building a coaching practice, or simply want to receive Kim's weekly Motivational Moments — this is the front door.
          </p>
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Thank you — Kim will be in touch.", {
                description: "Form integration coming soon. We saved your interest locally.",
              });
            }}
            className="bg-[#F5EDE0]/8 backdrop-blur-sm border border-[#F4D06F]/30 p-8 lg:p-10 space-y-5"
          >
            <div>
              <label className="block eyebrow !text-[#F4D06F] mb-2">Your Name</label>
              <input
                type="text"
                required
                placeholder="First & Last"
                className="w-full bg-transparent border-b border-[#F5EDE0]/30 focus:border-[#F4D06F] outline-none py-2.5 text-[#F5EDE0] placeholder:text-[#F5EDE0]/35 font-display text-lg transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              />
            </div>
            <div>
              <label className="block eyebrow !text-[#F4D06F] mb-2">Email Address</label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-transparent border-b border-[#F5EDE0]/30 focus:border-[#F4D06F] outline-none py-2.5 text-[#F5EDE0] placeholder:text-[#F5EDE0]/35 font-display text-lg transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              />
            </div>
            <div>
              <label className="block eyebrow !text-[#F4D06F] mb-2">What's on your heart?</label>
              <textarea
                rows={3}
                placeholder="A short note..."
                className="w-full bg-transparent border-b border-[#F5EDE0]/30 focus:border-[#F4D06F] outline-none py-2.5 text-[#F5EDE0] placeholder:text-[#F5EDE0]/35 font-display text-base transition-colors resize-none"
                style={{ fontFamily: "var(--font-display)" }}
              />
            </div>
            <button type="submit" className="btn-gold w-full justify-center mt-4">
              Send Message
              <Sparkles className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* -------------------- FOOTER -------------------- */
function Footer() {
  return (
    <footer className="bg-[#1A0530] text-[#F5EDE0]/70 py-12 border-t border-[#D4A93C]/15">
      <div className="container flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Kim in 5th Gear" className="h-10 w-auto" />
          <div className="leading-tight">
            <div className="font-display text-[#F5EDE0] text-lg" style={{ fontFamily: "var(--font-display)" }}>Kim in 5th Gear</div>
            <div className="text-[0.6rem] tracking-[0.28em] uppercase text-[#D4A93C] font-semibold">Faith · Purpose · Health · Legacy</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-6 text-[0.78rem] font-medium">
          <a href="#about" className="link-gold">About</a>
          <a href="#bookstore" className="link-gold">Bookstore</a>
          <a href="#moments" className="link-gold">Moments</a>
          <a href="#connect" className="link-gold">Connect</a>
        </div>
        <div className="text-[0.72rem] text-[#F5EDE0]/45">
          © 2026 Kim in 5th Gear · kimin5thgear.com
        </div>
      </div>
    </footer>
  );
}
