import Image from "next/image";
import { EnquiryModal } from "@/components/EnquiryModal";
import type { CourseOption } from "@/components/EnquiryForm";
import {
  BadgeCheck,
  BriefcaseBusiness,
  ChevronDown,
  Compass,
  Layers,
  MessageSquareText,
  Rocket,
  Target,
  Users,
  Wand2,
  Trophy,
} from "lucide-react";

const roadmap: Array<{
  n: string;
  title: string;
  copy: string;
  dot: string;
  tile: string;
  iconColor: string;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; "aria-hidden"?: boolean | "true" }>;
}> = [
  { n: "01", title: "Foundation Track", copy: "Digital basics, brand thinking, research and campaign planning.", dot: "#f2668b", tile: "#fde3e3", iconColor: "#e11d48", Icon: Compass },
  { n: "02", title: "Growth Systems", copy: "SEO, paid ads, content strategy and social media execution.", dot: "#d96ab4", tile: "#e6e0fb", iconColor: "#7c3aed", Icon: Target },
  { n: "03", title: "AI Creative Lab", copy: "AI-assisted design, video, copy and faster production workflows.", dot: "#a57be0", tile: "#fdf0c4", iconColor: "#d97706", Icon: Wand2 },
  { n: "04", title: "Portfolio Studio", copy: "Build real campaign blueprints, storefronts and case studies.", dot: "#7f8ae6", tile: "#dfe8fb", iconColor: "#2546F0", Icon: Layers },
  { n: "05", title: "Career Launch", copy: "Mentorship, portfolio reviews, interview prep and freelancing guidance.", dot: "#4fcdbd", tile: "#dcf5e6", iconColor: "#16a34a", Icon: Rocket },
];

const tools: Array<[string, string]> = [
  ["Meta Ads", "/assests/tools/meta.png"],
  ["Google Ads", "/assests/tools/GOOGLE_ADS.svg"],
  ["SEO", "/assests/tools/seo.jpg"],
  ["Canva", "/assests/tools/Canva.png"],
  ["WordPress", "/assests/tools/WordPress.png"],
  ["Shopify", "/assests/tools/Shopify.png"],
  ["ChatGPT", "/assests/tools/ChatGPT.png"],
  ["Amazon Seller", "/assests/tools/Amazon-Seller.jpg"],
  ["CapCut", "/assests/tools/CapCut.png"],
  ["GA4", "/assests/tools/GA4.webp"],
  ["Figma", "/assests/tools/Figma.png"],
  ["Notion", "/assests/tools/Notion.png"],
];

const steps = [
  { icon: MessageSquareText, title: "Share your goal", copy: "Tell us whether it is a job, freelancing, side income or your own business." },
  { icon: Users, title: "Talk to a mentor", copy: "A free counselling call to map your background to the right track." },
  { icon: BadgeCheck, title: "Choose your track", copy: "Pick online live or Mohali classroom and a batch that fits your schedule." },
  { icon: Trophy, title: "Start building", copy: "Learn by doing with live projects, reviews and portfolio-ready work." },
];

const faqs: Array<[string, string]> = [
  ["Which course is right for me?", "Book a free counselling call. We match your background and goal (job, freelancing, side income or business) to one of our five tracks."],
  ["Can I learn online from another city?", "Yes. Live online cohorts are open from anywhere, with recordings and doubt-clearing sessions. Classroom batches run in Mohali."],
  ["Do I need prior experience?", "No. Foundation modules start from the basics, and advanced tracks are built for people who already know the fundamentals."],
  ["Are projects included?", "Every batch includes guided practical assignments, reviewed by trainers, so you finish with real portfolio work."],
  ["Will I get career guidance?", "Yes. Portfolio reviews, interview preparation and freelancing guidance are part of the programs."],
  ["Can business owners join?", "Absolutely. Many learners are founders who want to run their own marketing, storefronts and ads."],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8b5cf6]">
      <span className="h-px w-6 bg-gradient-to-r from-[#ff2d75] to-[#8b5cf6]" aria-hidden="true" />
      {children}
    </p>
  );
}

export function HomeReferenceBlocks({ courses }: { courses: CourseOption[] }) {
  return (
    <>
      {/* Real outcomes */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center"><Eyebrow>Real outcomes</Eyebrow></div>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
              Not just another <span className="accent-serif">course.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#475569]">
              Learn inside practical labs, create proof of work and leave with a clearer path toward
              a job, client, side income or business goal.
            </p>
          </div>

          <div className="outcome-bento mt-12">
            <div className="outcome-card outcome-a">
              <BriefcaseBusiness className="outcome-glyph" aria-hidden="true" />
              <div className="outcome-text text-white">
                <span className="outcome-num text-white/70">01</span>
                <h3>Build a portfolio that speaks</h3>
                <p>Real campaign blueprints, audits and storefronts you can show to employers and clients.</p>
              </div>
            </div>

            <div className="outcome-card outcome-b">
              <div className="outcome-text">
                <span className="outcome-num lg-gradient-text">02</span>
                <h3>Learn tools used by teams</h3>
                <p>Meta Ads, Google Ads, GA4, Canva, Shopify and AI tools, hands-on from week one.</p>
              </div>
            </div>

            <div className="outcome-card outcome-c">
              <div className="outcome-text">
                <span className="outcome-num lg-gradient-text">03</span>
                <h3>Get feedback while you build</h3>
                <p>Trainer reviews on every assignment, plus weekly doubt-clearing clinics.</p>
              </div>
            </div>

            <div className="outcome-card outcome-d">
              <Rocket className="outcome-glyph" aria-hidden="true" />
              <div className="outcome-text text-white">
                <span className="outcome-num text-white/70">04</span>
                <h3>Choose online or classroom</h3>
                <p>Live online cohorts from anywhere, or classroom batches in Mohali.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 lg:py-24" id="roadmap">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Your learning roadmap</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
              From first skill to <span className="accent-serif">real-world</span> confidence.
            </h2>
          </div>

          <ol className="relative mx-auto mt-14 flex max-w-xl flex-col gap-4 before:absolute before:bottom-8 before:left-[1.125rem] before:top-8 before:w-px before:bg-slate-300 before:content-['']">
            {roadmap.map(({ n, title, copy, dot, tile, iconColor, Icon }) => (
              <li key={n} className="relative pl-14">
                <span
                  className="absolute left-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-sm font-bold text-white shadow-[0_6px_14px_-4px_rgba(15,23,42,0.35)] ring-4 ring-white"
                  style={{ background: dot }}
                >
                  {n}
                </span>
                <div className="flex items-center gap-4 rounded-2xl bg-white px-4 py-4 shadow-[0_10px_30px_-12px_rgba(37,70,240,0.18)] ring-1 ring-slate-100 sm:gap-5 sm:px-5">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: tile }}
                  >
                    <Icon className="h-7 w-7" style={{ color: iconColor }} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-tight text-[#0B1120]">{title}</h3>
                    <p className="mt-1 text-sm leading-snug text-[#64748B]">{copy}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Toolset */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>The toolset</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
              Become fluent in the tools that <span className="accent-serif">move work</span> forward.
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {tools.map(([name, src]) => (
              <div key={name} className="glass-card flex min-h-32 flex-col items-center justify-center gap-3 rounded-2xl px-4 py-6 text-center">
                <Image
                  src={src}
                  alt={`${name} logo`}
                  width={96}
                  height={96}
                  className="h-12 w-12 rounded-xl object-contain"
                />
                <span className="text-sm font-bold text-[#1E293B]">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Simple next steps</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
              Your path to the <span className="accent-serif">right program.</span>
            </h2>
          </div>
          <ol className="mx-auto mt-14 flex max-w-3xl flex-col gap-5">
            {steps.map(({ icon: Icon, title, copy }, i) => {
              const warm = i % 2 === 0;
              return (
                <li key={title} className="relative pl-[4.25rem] sm:pl-24">
                  {i < steps.length - 1 && (
                    <span
                      className="absolute left-0 top-1/2 h-[calc(100%+1.25rem)] w-6 rounded-l-full border-2 border-r-0 border-[#7c4dcc]/70 sm:w-7"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`absolute left-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full font-display text-2xl font-bold text-white shadow-[0_10px_22px_-6px_rgba(0,0,0,0.35)] ring-4 ring-white sm:h-14 sm:w-14 sm:text-3xl ${
                      warm
                        ? "bg-gradient-to-br from-[#ffa940] to-[#ff6a1a]"
                        : "bg-gradient-to-br from-[#9b6cf7] to-[#6d3df0]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div
                    className={`relative flex items-center gap-4 overflow-hidden rounded-[1.75rem] border p-5 shadow-[0_14px_34px_-18px_rgba(37,70,240,0.35)] sm:gap-6 sm:p-6 ${
                      warm
                        ? "border-[#ffd9b0] bg-gradient-to-br from-[#fff4e6] to-[#ffe4c7]"
                        : "border-[#dccffb] bg-gradient-to-br from-[#f5f0ff] to-[#e6dcff]"
                    }`}
                  >
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_8px_18px_-8px_rgba(0,0,0,0.25)] sm:h-16 sm:w-16 ${
                        warm ? "text-[#f97316]" : "text-[#6d3df0]"
                      }`}
                    >
                      <Icon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className={`font-display text-xl font-bold sm:text-2xl ${warm ? "text-[#b45309]" : "text-[#4c2bb8]"}`}>
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569] sm:text-base">{copy}</p>
                    </div>
                    <Icon
                      className={`pointer-events-none absolute -bottom-4 -right-3 h-28 w-28 opacity-[0.07] ${warm ? "text-[#f97316]" : "text-[#6d3df0]"}`}
                      aria-hidden="true"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Eyebrow>Questions, answered</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
                Everything you need <span className="accent-serif">before you begin.</span>
              </h2>
              <div className="mt-8 rounded-[1.7rem] bg-gradient-to-br from-[#ff2d75] via-[#8b5cf6] to-[#2546F0] p-6 text-white shadow-[0_24px_50px_-16px_rgba(139,92,246,0.6)] ring-1 ring-white/50">
                <p className="font-display text-2xl font-bold">Ready to start?</p>
                <p className="mt-1.5 text-sm text-white/85">Get a clear recommendation for your next skill track.</p>
                <EnquiryModal
                  courses={courses}
                  triggerLabel="Book counselling"
                  triggerClassName="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#6d3df0] shadow-lg"
                />
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {faqs.map(([q, a]) => (
                <details key={q} className="faq-item glass-card group rounded-2xl">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-[#1E293B] sm:text-base [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#8b5cf6] transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-[#64748B]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
