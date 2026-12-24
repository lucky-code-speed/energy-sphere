import Link from "next/link";
import { navLinks } from "./navLinks";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">
            Energy<span className="text-flame-400">Sphere</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            An Oil and Gas digital experience platform, built as a proof of concept with Next.js, React and TypeScript.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm leading-relaxed">
          <p className="font-semibold uppercase tracking-wider text-white">Disclaimer</p>
          <p className="mt-3">
            Not an official product. Asset and operational data is simulated. Industry statistics link to their public
            sources. Photographs are AI-generated with Microsoft Copilot and do not show real facilities.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">EnergySphere POC · v1.5</div>
    </footer>
  );
}
