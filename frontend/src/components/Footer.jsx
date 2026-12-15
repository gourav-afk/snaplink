import { Link } from "react-router-dom";
import { FiLink2, FiLinkedin, FiGithub, FiArrowUpRight } from "react-icons/fi";

const footerSections = [
    { title: "Explore", links: [{ name: "Home", path: "/" }, { name: "About us", path: "/about" }] },
    { title: "Account", links: [{ name: "Log in", path: "/login" }, { name: "Create account", path: "/register" }] }
];
const socialLinks = [
    { name: "LinkedIn", icon: FiLinkedin, url: "https://www.linkedin.com/in/gourav-nitr/" },
    { name: "GitHub", icon: FiGithub, url: "https://github.com/gourav-afk" }
];

const Footer = () => (
    <footer className="bg-slate-900 text-slate-400">
        <div className="mx-auto max-w-7xl px-6 pb-6 pt-14 lg:px-14">
            <div className="grid grid-cols-2 gap-10 pb-12 md:grid-cols-3 lg:grid-cols-5">
                <div className="col-span-2 md:col-span-3 lg:col-span-2">
                    <Link to="/" className="inline-flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><FiLink2 size={24} /></div>
                        <span className="text-xl font-bold tracking-tight text-white">Snap<span className="text-indigo-400">Link</span></span>
                    </Link>
                    <p className="mt-5 font-medium text-slate-200">Shorten. Share. Understand.</p>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed">A simpler way to create, manage and track your links. Built to make sharing effortless and link analytics accessible.</p>
                </div>
                {footerSections.map(({ title, links }) => (
                    <div key={title}>
                        <h3 className="mb-5 text-sm font-semibold text-white">{title}</h3>
                        <ul className="space-y-4">
                            {links.map(({ name, path }) => <li key={path}><Link to={path} className="text-sm transition-colors duration-200 hover:text-indigo-400">{name}</Link></li>)}
                        </ul>
                    </div>
                ))}
                <div>
                    <h3 className="mb-5 text-sm font-semibold text-white">Developer</h3>
                    <ul className="space-y-4">
                        {socialLinks.map(({ name, icon: Icon, url }) => (
                            <li key={name}>
                                <a href={url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm transition-colors duration-200 hover:text-indigo-400">
                                    <Icon size={17} />{name}<FiArrowUpRight size={13} className="opacity-50 transition duration-200 group-hover:opacity-100 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs sm:flex-row">
                <p>&copy; {new Date().getFullYear()} SnapLink. All rights reserved.</p>
                <p>Designed &amp; developed by <a href="https://www.linkedin.com/in/gourav-nitr/" target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-400 transition-colors hover:text-indigo-300">Gourav</a></p>
            </div>
        </div>
    </footer>
);

export default Footer;
