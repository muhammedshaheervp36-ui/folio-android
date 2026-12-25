import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "./utils/cn";
import { LogoBrand, LogoS, Wordmark } from "./components/LogoS";
import ScaledPoster from "./components/ScaledPoster";
import { POSTS, CATEGORY_LABEL, type Category } from "./data/posts";

/* ---------------- icons ---------------- */

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.02c-.24.68-1.4 1.33-1.94 1.41-.51.08-1.18.12-3.41-.8-2.85-1.18-4.68-4.08-4.82-4.27-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.35.26-.28.58-.35.77-.35.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.58.82 2 .89 2.15.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.18-.31.4-.44.53-.15.15-.31.31-.13.62.18.31.8 1.32 1.72 2.14 1.18 1.05 2.17 1.37 2.48 1.52.31.15.49.13.67-.08.18-.2.77-.9 1-.1.2-.3.42-.25.7-.15.28.1 1.78.84 2.08.99.3.15.51.22.58.35.07.13.07.75-.17 1.43z" />
    </svg>
  );
}

/* ---------------- reveal-on-scroll ---------------- */

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={cn("reveal", inView && "is-in", className)}>
      {children}
    </div>
  );
}

/* ---------------- nav ---------------- */

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-3">
          <LogoBrand className="h-9 w-9 ring-1 ring-ink/10" />
          <div className="flex flex-col">
            <Wordmark className="text-xl leading-none" />
            <span className="text-[10px] font-bold tracking-widest text-ink/50 uppercase">Design Studio</span>
          </div>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink/70 sm:flex">
          <a href="#work" className="transition hover:text-ink">
            Work
          </a>
          <a href="#brand" className="transition hover:text-ink">
            Brand System
          </a>
          <a href="#contact" className="transition hover:text-ink">
            Contact
          </a>
        </nav>
        <a
          href="https://wa.me/918589854607?text=Hello%20s_creationz%2C%20I%20would%20like%20to%20inquire%20about%20a%20poster%20design."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#15171f] px-4 py-2 font-display text-xs font-bold text-paper shadow-sm transition hover:-translate-y-0.5 hover:bg-ink/85 sm:text-sm"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </header>
  );
}

/* ---------------- hero deck ---------------- */

function HeroDeck({ onOpen }: { onOpen: (i: number) => void }) {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setActive((a) => (a + 1) % POSTS.length), 2800);
    return () => clearInterval(t);
  }, [hover]);

  return (
    <div
      className="relative h-[440px] sm:h-[480px]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {POSTS.map((post, i) => {
        const d = (i - active + POSTS.length) % POSTS.length;
        return (
          <button
            key={post.id}
            onClick={() => onOpen(i)}
            aria-label={`Open ${post.title}`}
            className={cn(
              "absolute left-1/2 top-1/2 w-[210px] cursor-pointer rounded-xl transition-all duration-700 ease-out sm:w-[240px]",
              d === 0 && "ring-2 ring-ink/70 shadow-[0_30px_60px_-20px_rgba(21,23,31,0.5)]"
            )}
            style={{
              transform: `translate(calc(-50% + ${d * 32}px), calc(-50% + ${d * 14}px)) rotate(${d * 4 - 2}deg) scale(${
                d === 0 ? 1 : 1 - d * 0.03
              })`,
              zIndex: 40 - d * 10,
            }}
          >
            <ScaledPoster
              src={post.imageUrl}
              alt={post.title}
              className="overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_-20px_rgba(21,23,31,0.45)]"
            />
          </button>
        );
      })}

      <div className="absolute -right-1 top-2 flex items-center gap-2 rounded-full border border-ink/15 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur">
        <span className="pulse-dot h-2 w-2 rounded-full bg-brand-yellow" />
        <span className="font-display text-[11px] font-bold tracking-wide text-ink/80">4 Authentic Posters · 2026</span>
      </div>

      <div className="absolute inset-x-0 -bottom-5 flex items-center justify-between text-xs font-semibold text-ink/65">
        <span key={active} className="reveal is-in font-display font-bold text-ink truncate max-w-[260px]">
          {POSTS[active].title}
        </span>
        <span className="hidden sm:block text-ink/50 text-[11px]">Click card to inspect case sheet →</span>
      </div>
    </div>
  );
}

/* ---------------- lightbox ---------------- */

function Lightbox({ index, onClose }: { index: number; onClose: () => void }) {
  const post = POSTS[index];
  if (!post) return null;

  const whatsappMsg = encodeURIComponent(
    `Hello s_creationz, I saw your portfolio and I would like to order a poster design similar to "${post.title}".`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-3 sm:p-5 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-paper shadow-2xl md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:overflow-hidden"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink/85 text-paper transition hover:rotate-90 hover:bg-ink"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Poster preview container */}
        <div className="flex items-center justify-center bg-[#0d0f14] p-4 sm:p-8 md:min-h-[580px]">
          <div style={{ width: "min(410px, calc((100vh - 180px) * 0.72), 90vw)" }} className="mx-auto">
            <div className="overflow-hidden rounded-xl shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-auto object-contain block max-h-[80vh]"
              />
            </div>
          </div>
        </div>

        {/* Case Details */}
        <aside className="flex flex-col gap-4 p-6 sm:p-8 overflow-y-auto max-h-[85vh]">
          <div>
            <span className="inline-block rounded-full bg-ink px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-paper">
              {CATEGORY_LABEL[post.category]}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-ink">{post.title}</h3>
            {post.titleMly && (
              <p className="mt-2 font-mly text-sm font-semibold text-brand-blue leading-snug">
                {post.titleMly}
              </p>
            )}
            <div className="mt-2 border-l-2 border-brand-yellow pl-3">
              <p className="text-sm font-bold text-ink/80">{post.client}</p>
              {post.clientMly && <p className="font-mly text-xs text-ink/60">{post.clientMly}</p>}
            </div>
            <p className="mt-1 text-xs font-semibold text-ink/50 uppercase tracking-wide">{post.service}</p>
          </div>

          {post.date && (
            <div className="rounded-lg bg-neutral-100 p-2.5">
              <p className="font-display text-[11px] font-bold uppercase tracking-wider text-ink/50">Date &amp; Schedule</p>
              <p className="font-mly text-xs font-bold text-ink/80 mt-0.5">{post.date}</p>
            </div>
          )}

          {post.contact && (
            <div className="rounded-lg bg-neutral-100 p-2.5">
              <p className="font-display text-[11px] font-bold uppercase tracking-wider text-ink/50">Notice Inquiries</p>
              <p className="font-display text-xs font-bold text-ink/80 mt-0.5">{post.contact}</p>
            </div>
          )}

          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-wider text-ink/50">Palette</p>
            <div className="mt-2 flex gap-2">
              {post.palette.map((c) => (
                <span key={c} className="flex flex-col items-center gap-1">
                  <span className="h-7 w-7 rounded-full border border-ink/15 shadow-sm" style={{ background: c }} />
                  <span className="font-display text-[9px] font-semibold text-ink/50">{c}</span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-wider text-ink/50">Typography</p>
            <p className="mt-1 text-sm font-semibold text-ink/85">{post.typeface}</p>
          </div>

          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-wider text-ink/50">Design Notes</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">{post.notes}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-ink/10 pt-3">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full border border-ink/15 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-ink/70">
                {t}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={`https://wa.me/918589854607?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 font-display text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#20bd5a]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Inquire about this design on WhatsApp</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------------- brand section ---------------- */

const SERVICES = [
  { icon: "M4 4h12v16H4z M7 8h6 M7 12h6 M7 16h3", name: "Campaign Posters", desc: "School admissions, institutional drives & WhatsApp kits" },
  { icon: "M3 8h14l-2.5 4L17 16H3L5.5 12 3 8Z", name: "Felicitation Flaps", desc: "Street flaps (33 × 48 in), rank holders & student congratulations" },
  { icon: "M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z", name: "Event & Anniversary Invites", desc: "School jubilees, farewells, guest line-ups & luxury damask prints" },
  { icon: "M4 5h16v11H8l-4 4V5Z M8 9h8 M8 12h5", name: "Seasonal & Lecture Series", desc: "Multi-day Ramadan schedules, speaker rosters & social media kits" },
];

function BrandSection() {
  return (
    <section id="brand" className="bg-ink py-20 text-paper">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-brand-yellow">Brand Identity</p>
              <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">The Mark &amp; The System</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-paper/60">
              The signature <span className="text-brand-yellow font-bold">s_creationz</span> mark — a fluid calligraphic 'S' whose cord flows seamlessly into a computer mouse, crowned with a spark of creativity.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal delay={80}>
            <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-[#0b0c10] p-8 text-center sm:p-10">
              <LogoBrand className="h-32 w-32 rounded-2xl shadow-2xl ring-2 ring-white/20" />
              <div>
                <Wordmark className="text-2xl" color="#f4f1e6" />
                <p className="mt-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-brand-yellow">
                  Official Studio Mark · Sunburst Yellow &amp; Royal Blue
                </p>
              </div>
              <p className="max-w-xs text-xs leading-relaxed text-paper/60">
                Crafted for instant brand recall on high-visibility flex flaps, corner watermarks, and WhatsApp profile avatars.
              </p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="flex h-full flex-col items-center justify-between gap-5 rounded-2xl bg-brand-yellow p-8 text-center text-ink sm:p-10">
              <div className="flex flex-col items-center gap-4">
                <LogoS className="h-28 w-auto" color="#2B34A8" sparkle="#2B34A8" sparkleCore="#27C6E6" />
                <Wordmark className="text-2xl" color="#2B34A8" />
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-ink/70">
                  Precision Monogram · Vector Calibration
                </span>
              </div>
              <p className="max-w-xs text-xs leading-relaxed text-ink/75">
                Built to scale seamlessly from a 33-inch flex banner down to a 32-pixel favicon with zero loss in character.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            { label: "Display & Title", sample: "Aa Gg 042", name: "Space Grotesk", cls: "font-display" },
            { label: "Malayalam Headlines", sample: "അ ആ ഖ ഘ ങ", name: "Baloo Chettan 2", cls: "font-mly font-bold" },
            { label: "Arabic Calligraphy", sample: "جامعة أم القرى", name: "Amiri / Thuluth", cls: "font-arabic text-3xl" },
          ].map((t, i) => (
            <Reveal key={t.label} delay={i * 80}>
              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-paper/45">{t.label}</p>
                <p className={cn("mt-2 text-3xl", t.cls)}>{t.sample}</p>
                <p className="mt-1 text-sm font-semibold text-paper/65">{t.name}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={i * 70}>
              <div className="group h-full rounded-xl border border-white/10 p-5 transition hover:-translate-y-1 hover:border-brand-yellow/70 hover:bg-white/5">
                <svg viewBox="0 0 24 24" className="h-7 w-7 text-brand-yellow" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                  <path d={s.icon} />
                </svg>
                <p className="mt-3 font-display font-bold text-white">{s.name}</p>
                <p className="mt-1 text-sm leading-snug text-paper/55">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- app ---------------- */

export default function App() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const shown = POSTS.map((p, i) => ({ ...p, index: i })).filter((p) => filter === "all" || p.category === filter);

  return (
    <div id="top" className="min-h-screen">
      <Nav />

      {/* hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full opacity-60"
          style={{ background: "radial-gradient(circle, rgba(254,229,0,0.35), transparent 65%)" }}
        />
        <div
          className="pointer-events-none absolute -left-52 top-64 h-[420px] w-[420px] rounded-full opacity-50"
          style={{ background: "radial-gradient(circle, rgba(43,52,168,0.14), transparent 65%)" }}
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
          <div>
            <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.24em] text-ink/60">
              <span className="pulse-dot h-2 w-2 rounded-full bg-brand-yellow" />
              Poster &amp; Print Design Studio · Kerala
            </p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.04] sm:text-6xl text-ink">
              Community stories, made into posters people <mark className="rounded-md bg-brand-yellow/90 px-2 text-ink">keep.</mark>
            </h1>
            <p className="mt-4 font-mly text-lg font-bold text-brand-blue leading-relaxed">
              കോഴ്സും, കോളേജും, റമളാനും, വാർഷികവും — ഓരോന്നിനും ഒരു വേറെ സ്വരം.
            </p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/70">
              <strong className="text-ink font-semibold">s_creationz</strong> crafts announcement posters, street flaps, and invitation suites for institutions and organizations across Kerala &amp; the Gulf — set in bold Malayalam and classical Arabic.
            </p>

            {/* Quick poster tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {POSTS.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setLightbox(i)}
                  className="rounded-full border border-ink/20 bg-white/80 px-3.5 py-1.5 text-[12px] font-semibold text-ink/80 transition hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper shadow-xs"
                >
                  {p.title}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/918589854607?text=Hello%20s_creationz%2C%20I%20would%20like%20to%20order%20a%20poster%20design."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 font-display text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#20bd5a]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Order on WhatsApp (+91 8589854607)</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 font-display text-sm font-bold text-ink hover:text-brand-blue transition"
              >
                Browse All Posters
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" />
                </svg>
              </a>
            </div>
          </div>

          <HeroDeck onOpen={(i) => setLightbox(i)} />
        </div>
      </section>

      {/* marquee */}
      <div className="overflow-hidden border-y-2 border-ink/80 bg-brand-yellow py-2.5 shadow-sm">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center gap-8 pr-8 font-display text-xs sm:text-sm font-bold tracking-wider text-ink">
              {[
                "ADMISSIONS OPEN 2025–26",
                "ഖുർആൻ മനഃപാഠം — അഭിനന്ദനങ്ങൾ",
                "നിറവ് 101-ാം സ്കൂൾ വാർഷികം",
                "റമദാൻ പ്രഭാഷണ പരമ്പര (SYS SKSSF)",
                "MALAYALAM × ARABIC × ENGLISH TYPOGRAPHY",
                "STREET FLAPS · FLEX · SOCIAL KITS",
                "PHONE: +91 8589854607",
              ].map((t) => (
                <span key={t} className="flex items-center gap-8">
                  {t}
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
                    <path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4L6 0Z" fill="currentColor" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* work */}
      <section id="work" className="mx-auto max-w-5xl px-5 py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">Selected Portfolio</p>
              <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
                Original Posters, <span className="text-brand-blue">Real Impact</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", "campaign", "recognition", "event", "seasonal"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition",
                    filter === c
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/20 bg-white/60 text-ink/65 hover:border-ink/50 hover:text-ink"
                  )}
                >
                  {CATEGORY_LABEL[c]}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
          {shown.map((post, idx) => (
            <Reveal key={post.id} delay={(idx % 2) * 100}>
              <div className="group cursor-pointer" onClick={() => setLightbox(post.index)}>
                <div className="overflow-hidden rounded-xl ring-1 ring-ink/15 shadow-[0_20px_45px_-25px_rgba(21,23,31,0.4)] transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_35px_60px_-25px_rgba(21,23,31,0.5)] group-hover:ring-ink/30">
                  <ScaledPoster src={post.imageUrl} alt={post.title} />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight group-hover:text-brand-blue transition">
                      {post.title}
                    </h3>
                    {post.titleMly && (
                      <p className="mt-1 font-mly text-xs font-semibold text-ink/75 line-clamp-1">
                        {post.titleMly}
                      </p>
                    )}
                    <p className="mt-1 text-sm font-semibold text-ink/55">{post.client}</p>
                    <p className="mt-0.5 text-[13px] text-ink/65">{post.service}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span className="rounded-full border border-ink/15 bg-white/70 px-2.5 py-1 text-[11px] font-bold text-ink/60">
                      {CATEGORY_LABEL[post.category]}
                    </span>
                    <div className="flex gap-1.5">
                      {post.palette.map((c) => (
                        <span key={c} className="h-3.5 w-3.5 rounded-full border border-ink/20 shadow-xs" style={{ background: c }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <BrandSection />

      {/* contact / footer */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">Contact &amp; Commissions</p>
              <h2 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Have an announcement that <mark className="rounded-md bg-brand-yellow/90 px-2">needs a poster?</mark>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">
                Send your date, guest list, and photos — we craft posters that command attention in print and on screens. Fast turnaround with print-ready high resolution files and optimized WhatsApp cuts.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/918589854607?text=Hello%20s_creationz%2C%20I%20would%20like%20to%20order%20a%20poster%20design."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 font-display font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#20bd5a]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp: +91 8589854607</span>
                </a>
                <a
                  href="tel:+918589854607"
                  className="rounded-full border border-ink/25 px-6 py-3 font-display font-bold text-ink transition hover:-translate-y-0.5 hover:border-ink"
                >
                  Call: 8589854607
                </a>
              </div>
            </div>
            <div className="float-soft flex flex-col items-center gap-4 rounded-2xl border border-ink/10 bg-white/70 p-10 text-center shadow-sm">
              <LogoBrand className="h-24 w-24 ring-2 ring-ink/10 shadow-md" />
              <Wordmark className="text-2xl" />
              <p className="text-xs font-bold text-brand-blue tracking-wider uppercase">_SHAH_CREATIONZ</p>
              <p className="text-center text-sm font-semibold text-ink/60">
                Vatakara · Calicut · Kerala<br />
                Available for projects across India &amp; Gulf
              </p>
            </div>
          </div>
        </Reveal>

        <footer className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-ink/10 py-7 text-xs font-semibold text-ink/50 sm:flex-row">
          <p>© 2026 s_creationz — posters that speak. Design credit: _SHAH_CREATIONZ (8589854607)</p>
          <p>Typeset in Space Grotesk, Baloo Chettan 2 &amp; Amiri</p>
        </footer>
      </section>

      {lightbox !== null && <Lightbox index={lightbox} onClose={() => setLightbox(null)} />}
    </div>
  );
}

