import { FiLink2, FiBarChart2, FiShield, FiLayers, FiArrowDown } from "react-icons/fi";
import Reveal from "../components/Reveal";

const features = [
    { icon: FiLink2, title: "Effortless Shortening", description: "Transform long and complicated URLs into clean links that are easy to share.", color: "bg-indigo-50 text-indigo-600" },
    { icon: FiBarChart2, title: "Meaningful Analytics", description: "Track clicks and understand how your shortened links perform over time.", color: "bg-emerald-50 text-emerald-600" },
    { icon: FiShield, title: "Secure Access", description: "Manage your personal links through authenticated accounts and protected access.", color: "bg-violet-50 text-violet-600" },
    { icon: FiLayers, title: "Link Management", description: "Create, organize and monitor your shortened URLs from a single, convenient dashboard.", color: "bg-orange-50 text-orange-600" }
];

const AboutPage = () => (
    <main className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-14">
            <section className="grid items-center gap-12 lg:grid-cols-2">
                <Reveal>
                    <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold tracking-wide text-indigo-700">INTRODUCING SNAPLINK</span>
                    <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">Shorter links. <span className="block text-indigo-600">Smarter connections.</span></h1>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">SnapLink simplifies the way you share URLs. Create short, shareable links, manage them effortlessly and discover how they perform — all in one place.</p>
                </Reveal>
                <Reveal delay={0.12} className="min-w-0">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
                        <p className="mb-3 text-sm font-medium text-slate-600">Original URL</p>
                        <div className="truncate rounded-xl bg-slate-100 px-4 py-4 text-sm text-slate-600">https://example.com/articles/getting-started</div>
                        <div className="flex justify-center py-5">
                            <div className="rounded-full bg-indigo-50 p-3 text-indigo-600"><FiArrowDown size={22} /></div>
                        </div>
                        <p className="mb-3 text-sm font-medium text-slate-600">Shortened URL</p>
                        <div className="flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-4 font-medium text-indigo-700"><FiLink2 size={22} className="shrink-0" /><span className="truncate">snaplink.example/a8X2k</span></div>
                        <p className="mt-5 text-center text-xs text-slate-500">Illustrative example</p>
                    </div>
                </Reveal>
            </section>

            <section className="mt-20 sm:mt-28">
                <Reveal onScroll className="mb-10 text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Why SnapLink?</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything your links need.</h2>
                    <p className="mt-3 text-slate-600">Simple by design. Powerful where it matters.</p>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map(({ icon: Icon, title, description, color }, index) => (
                        <Reveal key={title} onScroll delay={index * 0.07}>
                            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:border-indigo-200 motion-safe:hover:-translate-y-1">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}><Icon size={24} /></div>
                                <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="mt-16 sm:mt-20">
                <Reveal onScroll>
                    <div className="rounded-3xl bg-slate-900 px-6 py-12 text-center sm:py-16">
                        <FiLink2 size={32} className="mx-auto mb-5 text-indigo-400" />
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Shorten. Share. Understand.</h2>
                        <p className="mx-auto mt-4 max-w-lg leading-relaxed text-slate-300">Turn long URLs into simple, shareable links. Manage them effortlessly and understand their performance with built-in click analytics.</p>
                    </div>
                </Reveal>
            </section>
        </div>
    </main>
);

export default AboutPage;
