/**
 * Footer: black bar matching Header and Sidebar, with the white "D" logo tile,
 * a row of links and a copyright line. Styled with Tailwind CSS.
 *
 * Props
 *  brand   wordmark text                        (default "Dresto")
 *  year    copyright year                       (default current year)
 *  links   [{ label, href }]                    (default About, Contact, Privacy, Terms)
 */
const defaultLinks = [
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy", href: "#privacy" },
    { label: "Terms", href: "#terms" },
];

interface FooterProps {
    brand?: string;
    year?: number;
    links?: { label: string; href: string }[];
}

export default function Footer({
    brand = "Dresto",
    year = new Date().getFullYear(),
    links = defaultLinks,
}: FooterProps) {
    return (
        <footer className="w-full border-t border-white/15 bg-black px-4 py-6 text-white sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-base font-bold text-black">
                        {brand.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-lg font-bold tracking-tight">{brand}</span>
                </div>

                {/* Links */}
                <nav aria-label="Footer">
                    <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1">
                        {links.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    className="inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium text-neutral-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <p className="mx-auto mt-4 max-w-7xl border-t border-white/15 pt-4 text-center text-xs text-neutral-500 sm:text-left">
                © {year} {brand}. All rights reserved.
            </p>
        </footer>
    );
}