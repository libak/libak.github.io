import Image from "next/image";

const apps = [
    {
        name: "Min El",
        tagline: "Today's electricity prices, and when power is cheap.",
        icon: "/assets/images/minel-icon.png",
        href: "https://play.google.com/store/apps/details?id=com.libak.minel",
    },
    {
        name: "GustSpot",
        tagline: "Live wind, waves and tide from coastal stations in Denmark and northern Germany.",
        icon: "/assets/images/gustspot-icon.png",
        href: "https://gustspot.com",
    },
    {
        name: "ToxicOrNot",
        tagline: "Scan a product and see which ingredients are a potential concern.",
        icon: "/assets/images/toxicornot/icon.svg",
        href: "/toxicornot",
    },
];

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-12 px-6 py-16 font-[family-name:var(--font-geist-sans)]">
            <div className="flex flex-col gap-2 text-center">
                <h1 className="text-4xl font-bold">Libak IT</h1>
                <p className="opacity-70">Apps made in Denmark</p>
            </div>
            <ul className="grid w-full max-w-5xl gap-6 md:grid-cols-3">
                {apps.map((app) => (
                    <li key={app.name}>
                        <a
                            href={app.href}
                            className="flex h-full flex-col items-center gap-4 rounded-3xl border border-neutral-500/30 p-8 text-center transition hover:border-neutral-500 hover:bg-neutral-500/10"
                        >
                            <Image src={app.icon} alt="" width={96} height={96} className="rounded-3xl"/>
                            <h2 className="font-semibold">{app.name}</h2>
                            <p className="opacity-70">{app.tagline}</p>
                        </a>
                    </li>
                ))}
            </ul>
        </main>
    );
}
