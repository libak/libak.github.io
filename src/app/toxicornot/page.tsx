import type {Metadata} from "next";
import Image from "next/image";
import {StoreRedirect} from "./StoreRedirect";
import {PLAY_URL} from "./storeLinks";

export const metadata: Metadata = {
    title: "ToxicOrNot – scan a product, see what's in it",
    description:
        "Scan a barcode or photograph an ingredient label. ToxicOrNot scores the product from 0 to 100 and explains every ingredient of concern.",
    icons: {icon: "/assets/images/toxicornot/icon.svg"},
};

const ACCENT = "#5EEAD4";

const verdictColor = {AVOID: "#FF8A80", CAUTION: "#FFB74D", OK: "#AED581", GOOD: "#81C784"} as const;

// Fictional products, like the app's own preview samples
const examples: { name: string; flag: string; positive: boolean; verdict: keyof typeof verdictColor; score: number }[] = [
    {name: "Neon Fizz Soda", flag: "Two synthetic dyes", positive: false, verdict: "AVOID", score: 12},
    {name: "Raw Wildflower Honey", flag: "Organic certified", positive: true, verdict: "GOOD", score: 86},
    {name: "Choco Crunch Cereal", flag: "Seed oil in main ingredients", positive: false, verdict: "CAUTION", score: 38},
    {name: "Plain Rolled Oats", flag: "Single whole-food ingredient", positive: true, verdict: "GOOD", score: 92},
    {name: "Ocean Breeze Shower Gel", flag: "Undisclosed fragrance", positive: false, verdict: "CAUTION", score: 41},
    {name: "Daily Multivitamin", flag: "Synthetic sweetener", positive: false, verdict: "OK", score: 63},
];

const faqs = [
    {
        q: "What does ToxicOrNot look for?",
        a: "Seed oils high in the list, synthetic dyes and sweeteners, additives banned in the EU, endocrine disruptors, heavy metals, pesticide residues, vague names like “flavouring”, fragrance, irritants and preservatives. It flags the good too, such as organic certification or a short, whole-food list. Every product gets a score from 0 to 100: Avoid, Caution, OK or Good.",
    },
    {
        q: "What can I scan?",
        a: "Food, drinks, supplements, personal care and household products. Scan the barcode, or photograph the ingredient list when there is no barcode.",
    },
    {
        q: "How is the score calculated?",
        a: "Every ingredient is scored, then the product. A product never scores more than 20 points above its worst ingredient, and food with a seed oil among its first five ingredients is capped at 50. The result tells you when a cap applied.",
    },
    {
        q: "Is ToxicOrNot free?",
        a: "Your first scan is free. After that, ToxicOrNot Pro gives you unlimited scans, monthly or yearly. The yearly plan starts with a 3-day free trial.",
    },
    {
        q: "Is ToxicOrNot medical advice?",
        a: "No. It is for information only. Talk to a doctor or dietitian about allergies, conditions or diet changes.",
    },
];

function AppleGlyph() {
    return (
        <svg viewBox="0 0 384 512" className="h-6 w-6 fill-current" aria-hidden>
            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
        </svg>
    );
}

function PlayGlyph() {
    return (
        <svg viewBox="0 0 512 512" className="h-6 w-6 fill-current" aria-hidden>
            <path d="M325.3 234.3 104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
        </svg>
    );
}

function StoreButtons({large = false}: { large?: boolean }) {
    const base = `inline-flex items-center gap-3 rounded-xl border border-white/25 bg-black ${large ? "px-6 py-3" : "px-4 py-2"}`;
    const name = large ? "text-2xl font-semibold" : "text-lg font-semibold";
    return (
        <div className="flex flex-wrap gap-3">
            <span aria-disabled="true" className={`${base} cursor-default opacity-50`}>
                <AppleGlyph/>
                <span className="flex flex-col leading-tight">
                    <span className="text-[11px]">Coming soon to the</span>
                    <span className={name}>App Store</span>
                </span>
            </span>
            <a href={PLAY_URL} className={`${base} transition hover:border-white/60`}>
                <PlayGlyph/>
                <span className="flex flex-col leading-tight">
                    <span className="text-[11px]">Get it on</span>
                    <span className={name}>Google Play</span>
                </span>
            </a>
        </div>
    );
}

function Phone({src, alt}: { src: string; alt: string }) {
    return (
        <div className="w-full max-w-[260px] rounded-[2.75rem] border border-white/20 bg-black p-2.5 shadow-[0_0_80px_rgba(94,234,212,0.15)]">
            <Image src={src} alt={alt} width={461} height={1000} className="rounded-[2.2rem]"/>
        </div>
    );
}

function ExampleCard({e}: { e: (typeof examples)[number] }) {
    const color = verdictColor[e.verdict];
    return (
        <div
            className="flex items-center justify-between gap-4 rounded-2xl border-2 bg-[#0F1514] p-4"
            style={{borderColor: `${color}99`, boxShadow: `0 0 24px ${color}22`}}
        >
            <div className="flex min-w-0 flex-col gap-1">
                <span className="flex items-center gap-2 font-semibold">
                    <Image src="/assets/images/toxicornot/icon.svg" alt="" width={20} height={20}/>
                    ToxicOrNot
                </span>
                <span className="text-sm text-white/60">{e.name}</span>
                <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide">
                    <span className="material-icons !text-sm" style={{color: e.positive ? verdictColor.GOOD : color}}>
                        {e.positive ? "check_circle" : "warning"}
                    </span>
                    {e.flag}
                </span>
            </div>
            <div className="flex flex-col items-end border-l border-white/10 pl-4">
                <span className="text-sm font-bold" style={{color}}>{e.verdict}</span>
                <span className="text-4xl font-bold">{e.score}</span>
            </div>
        </div>
    );
}

export default function ToxicOrNotPage() {
    return (
        <main className="min-h-screen bg-[#0A0D0D] text-white font-[family-name:var(--font-geist-sans)]">
            <StoreRedirect/>
            <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <a href="#" className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em]">
                    <Image src="/assets/images/toxicornot/icon.svg" alt="" width={28} height={28}/>
                    ToxicOrNot
                </a>
                <nav className="flex items-center gap-6 text-sm text-white/70">
                    <a href="#faq" className="hover:text-white">FAQ</a>
                    <a
                        href="#get"
                        className="rounded-lg border px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
                        style={{borderColor: ACCENT, color: ACCENT}}
                    >
                        Get the app
                    </a>
                </nav>
            </header>

            <section
                className="relative"
                style={{background: "radial-gradient(60% 70% at 25% 30%, rgba(15,110,102,0.45), transparent 70%)"}}
            >
                <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
                    <div className="flex flex-col gap-6">
                        <p className="text-xs font-bold uppercase tracking-[0.25em]" style={{color: ACCENT}}>
                            The ingredient scanner
                        </p>
                        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight lg:text-6xl">
                            Read the label.<br/>
                            <span style={{color: ACCENT}}>Know what&apos;s in it.</span>
                        </h1>
                        <p className="text-lg text-white/60">
                            Scan a barcode or photograph the ingredients.<br/>
                            Get a score from 0 to 100, and the reasons behind it.
                        </p>
                        <StoreButtons/>
                    </div>
                    <div className="flex justify-center md:justify-end">
                        <Phone src="/assets/images/toxicornot/home.png" alt="ToxicOrNot home screen with recent scans"/>
                    </div>
                </div>
            </section>

            <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-6 py-24 text-center">
                <Image src="/assets/images/toxicornot/icon.svg" alt="" width={72} height={72}/>
                <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Independent. No ads.</h2>
                <p className="text-white/60">
                    ToxicOrNot is made by Libak IT, a small studio in Denmark. It is paid for by subscribers, so there
                    are no ads and no product placements.
                </p>
                <p className="text-white/60">
                    Assessments draw on public findings from EFSA, the FDA, IARC, ECHA and the WHO, and on
                    peer-reviewed research. Product data comes from Open Food Facts.
                </p>
            </section>

            <section className="mx-auto max-w-6xl px-6 py-24">
                <div className="text-center">
                    <h2 className="text-4xl font-bold tracking-tight md:text-5xl">One scan.<br/>One clear score.</h2>
                    <p className="mt-4 text-white/60">Examples of what you see in the app.</p>
                </div>
                <div className="mt-14 grid items-center gap-10 md:grid-cols-[auto_1fr]">
                    <div className="flex justify-center">
                        <Phone src="/assets/images/toxicornot/result.png" alt="ToxicOrNot result: a cereal scoring 38, Caution"/>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {examples.map((e) => <ExampleCard key={e.name} e={e}/>)}
                    </div>
                </div>
            </section>

            <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
                <h2 className="text-center text-4xl font-bold tracking-tight md:text-5xl">Questions people ask.</h2>
                <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
                    {faqs.map((f) => (
                        <details key={f.q} className="group py-5">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                                {f.q}
                                <span className="text-xl transition group-open:rotate-45" style={{color: ACCENT}}>+</span>
                            </summary>
                            <p className="mt-3 leading-7 text-white/60">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section id="get" className="flex flex-col items-center gap-4 px-6 pb-24">
                <p className="text-white/60">Your first scan is free.</p>
                <StoreButtons large/>
            </section>

            <footer className="border-t border-white/10">
                <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-xs text-white/40">
                    <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-white">
                        <Image src="/assets/images/toxicornot/icon.svg" alt="" width={20} height={20}/>
                        ToxicOrNot
                    </span>
                    <p>Built by Libak IT ApS. © {new Date().getFullYear()}. Not medical advice. For information only.</p>
                </div>
            </footer>
        </main>
    );
}
