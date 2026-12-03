import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles, Workflow, Globe2, Bot } from "lucide-react";
import { SignupForm } from "@/components/signup-form";
import { BuildChooser } from "@/components/build-chooser";
import { SubscriberCount } from "@/components/growth-widgets";

const packBullets = [
  "Written for total beginners",
  "Works with ChatGPT, Gemini, or any chat AI",
  "No fluff, no hype",
];

const projects = [
  {
    icon: Workflow,
    label: "AUTOMATION",
    title: "Build an AI workflow from plain English",
    body: "Turn a repeated process into a trigger, actions, approval points, and a test plan.",
    href: "/build/ai-workflow-from-plain-english",
  },
  {
    icon: Globe2,
    label: "BUILD",
    title: "Launch an AI-made landing page",
    body: "Generate the first version, audit it, test it on mobile, and put it online.",
    href: null,
  },
  {
    icon: Bot,
    label: "AGENTS",
    title: "Design an AI agent that stays under control",
    body: "Define the job, tools, limits, and human checkpoints before giving it access.",
    href: null,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#eadfc9] bg-[radial-gradient(ellipse_at_85%_8%,rgba(198,151,73,.18),transparent_34%),linear-gradient(180deg,#fffaf0_0%,#fbfaf7_78%)]">
        <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(29,78,216,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(29,78,216,.05)_1px,transparent_1px)] [background-size:34px_34px]" />
        <div className="container-editorial relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4def8] bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[.13em] text-[#3158b5] shadow-sm">

              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Your AI Starter Surprise
            </span>
            <h1 className="mt-6 max-w-3xl font-editorial text-5xl font-semibold leading-[.98] tracking-[-.035em] text-[#0a1937] sm:text-6xl lg:text-7xl">
              A useful little <span className="text-[#b47b2b]">surprise</span> for your AI life.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4f5f79] sm:text-xl">
              A gift to help you get more out of AI—25 practical prompts, 5 ready-to-use workflows, and a simple way to get started. No jargon. No experience required.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#work-kit-signup" className="inline-flex items-center gap-2 rounded-xl border border-[#c69749] bg-[#c69749] px-6 py-3.5 font-bold text-[#14213d] shadow-[0_12px_30px_rgba(109,77,28,.18)] transition-colors hover:bg-[#b8873e]">
                Open Your Free AI Work Kit <ArrowRight className="h-4 w-4" />
              <BookOpen className="h-3.5 w-3.5" aria-hidden />
              THE AI WORK KIT
            </span>
            <h1 className="mt-6 max-w-3xl font-editorial text-4xl font-semibold leading-[1.04] tracking-[-.035em] text-[#0a1937] sm:text-5xl lg:text-6xl">
              25 AI Prompts That Will Help You Work Smarter, Build Faster, and Turn Your Ideas Into <span className="text-[#2457ff]">Income.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4f5f79] sm:text-xl">
              Discover how to use AI as your business partner, marketing team, content creator, research assistant, and personal productivity coach. No technical expertise required. Just copy, paste, and put AI to work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#work-kit-signup" className="primary-cta inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-bold shadow-[0_12px_30px_rgba(29,78,216,.22)]">
                Get Your Free AI Work Kit <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#lab" className="inline-flex items-center gap-2 rounded-xl border border-[#ccd7ea] bg-white/80 px-6 py-3.5 font-bold text-[#10213f] transition-colors hover:bg-white">
                Explore the AI Lab
              </Link>
            </div>

              <div id="work-kit-signup" className="mt-8 max-w-xl rounded-2xl border border-[#e7d5b2] bg-white/95 p-4 shadow-[0_16px_42px_rgba(109,77,28,.10)]">
              <p className="mb-2 text-sm font-bold text-[#0f1e3d]">Your free gift is ready. Where should we send it?</p>
              <SignupForm compact source="homepage-hero" buttonLabel="Send me the gift" />
              <SubscriberCount className="mt-2 text-[#3158b5]" />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_top_right,rgba(198,151,73,.28),transparent_55%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#d7bd8c] bg-[#fffdf8] p-3 shadow-[0_32px_90px_rgba(109,77,28,.16)] sm:p-4">
              <div className="relative overflow-hidden rounded-[1.45rem] border border-[#20345f] bg-[#07152f] p-5 sm:p-7">
                <div className="pointer-events-none absolute -right-8 top-0 h-full w-10 rotate-[18deg] bg-[#c69749]/20" />
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8bf91]/40 bg-[#c69749]/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.15em] text-[#f4d9a5]"><Sparkles className="h-3 w-3" /> A gift from LMTYAI</div>
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white"><Sparkles className="h-4 w-4 text-[#7da2ff]" /> LMTYAI Lab</div>
                <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]"/><span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]"/><span className="h-2.5 w-2.5 rounded-full bg-[#50d890]"/></div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[.055] p-4">
                  <div className="text-[11px] font-bold uppercase tracking-[.14em] text-[#7fa5ff]">You say</div>
                  <p className="mt-2 text-sm leading-6 text-white/90">“I want to automate the follow-up after someone fills out my website form.”</p>
                </div>
                <div className="ml-6 rounded-2xl border border-[#355ac0]/50 bg-[#10255b] p-4">
                  <div className="text-[11px] font-bold uppercase tracking-[.14em] text-[#9bb7ff]">AI maps it</div>
                  <div className="mt-3 space-y-2 text-sm text-white/85">
                    <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#6ea0ff]"/> Form submitted</div>
                    <div className="ml-1 h-4 border-l border-dashed border-white/20"/>
                    <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#6ea0ff]"/> Validate lead</div>
                    <div className="ml-1 h-4 border-l border-dashed border-white/20"/>
                    <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#ffd166]"/> Human approval</div>
                    <div className="ml-1 h-4 border-l border-dashed border-white/20"/>
                    <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#50d890]"/> Send + log result</div>
                  </div>
                </div>
              </div>
              <div className="mt-5 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-xs text-white/65">Inside: 25 prompts · 5 workflows · your first useful AI win</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="lab" className="border-b border-[#dfe6f0] bg-[#f4f7fc] py-16 sm:py-20">
        <div className="container-editorial">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[.14em] text-[#2457ff]">Interactive AI Lab</p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-[#0c1d3f] sm:text-5xl">Start with what you want to accomplish.</h2>
            <p className="mt-4 text-lg leading-8 text-[#56647a]">Pick a goal. The site shows you the kind of workflow to build and gives you a direct starting point.</p>
          </div>
          <BuildChooser />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[.14em] text-[#2457ff]">Build in public</p>
              <h2 className="mt-3 font-editorial text-4xl font-semibold text-[#0c1d3f]">Learn from projects that actually ship.</h2>
            </div>
            <p className="max-w-md text-[#5a687c]">Real workflows, real sites, real agents — broken down so a beginner can understand what happened.</p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {projects.map(({icon: Icon,label,title,body,href}) => (
              <article key={title} className="group rounded-3xl border border-[#dfe6f0] bg-[#fbfcff] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="flex items-center justify-between"><span className="text-[11px] font-bold tracking-[.15em] text-[#6a7da3]">{label}</span><Icon className="h-5 w-5 text-[#2457ff]"/></div>
                <h3 className="mt-8 font-editorial text-2xl font-semibold leading-tight text-[#0f1e3d]">{title}</h3>
                <p className="mt-3 leading-7 text-[#59677c]">{body}</p>
                {href ? (
                  <Link href={href} className="mt-8 inline-flex items-center gap-1 text-sm font-bold text-[#2457ff]">
                    Read the build <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <div className="mt-8 text-sm font-bold text-[#8b97aa]">Coming soon</div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="join" className="border-y border-[#20345f] bg-[#07152f] py-12 text-white sm:py-14">
        <div className="container-editorial grid max-w-5xl gap-8 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.14em] text-[#e8c98f]">A gift that keeps being useful</p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold leading-tight sm:text-4xl">A better way to get started with AI.</h2>
            <p className="mt-4 max-w-xl leading-7 text-[#c8d5ea]">Open your free kit: 25 practical prompts, 5 plug-and-play workflows, a one-page AI tool cheat sheet, and a 10-minute quick-start guide.</p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#dce5f5] sm:text-base">
              {packBullets.map((bullet) => <li key={bullet} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-[#7fa5ff]"/>{bullet}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[.055] p-5 shadow-[0_18px_55px_rgba(0,0,0,.22)] sm:p-6 [&_label]:!text-[#e4ecfa] [&_input]:!border-white/15 [&_input]:!bg-white [&_input]:!text-[#0f1e3d] [&_p]:!text-[#aebdd5] [&_a]:!text-white">
            <SignupForm source="homepage" />
          </div>
        </div>
      </section>

      <section className="bg-[#fbfaf7] py-16 sm:py-20">
        <div className="container-editorial grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.14em] text-[#2457ff]">Why this exists</p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-[#0f1e3d]">AI moved fast. Most explanations didn’t help normal people catch up.</h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-[#536177]">
            <p>I wasn’t going to sit on the sidelines, so I started learning, testing, building, failing, and figuring out what actually works.</p>
            <p>Let Me Teach You AI is where I turn that work into practical lessons you can use without pretending you need to become a programmer first.</p>
            <p className="font-semibold text-[#0f1e3d]">No fake guru act. No overnight-rich promises. Build something useful and learn from it.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#dfe6f0] bg-white py-16">
        <div className="container-editorial text-center">
          <h2 className="font-editorial text-4xl font-semibold text-[#0f1e3d]">Start with one useful thing.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#59677c]">Pick a goal in the AI Lab or get the free AI Work Kit.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="#lab" className="primary-cta rounded-xl px-6 py-3.5 font-bold">Open the AI Lab</Link>
            <Link href="/ai-work-kit" className="rounded-xl border border-[#ccd7ea] bg-white px-6 py-3.5 font-bold text-[#10213f]">Get the AI Work Kit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
