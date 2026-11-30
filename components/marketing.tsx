import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";

const NAV = [
  { href: "/arrive", label: "Arrive" },
  { href: "/matched", label: "Matched" },
  { href: "/unmatched", label: "Unmatched" },
  { href: "/paid", label: "Paid" },
  { href: "/rooms", label: "Rooms" },
];

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1080px] items-center gap-4 px-5">
        <Link href="/" className="flex items-center gap-2" aria-label="Clickora home">
          <Logo size={22} />
          <span className="text-[18px] font-medium">Clickora</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-1.5 text-[13.5px] text-muted hover:bg-white hover:text-ink">{item.label}</Link>
          ))}
        </nav>
        <Link href="/login" className="ml-auto hidden rounded-full bg-brand px-4 py-2 text-[13.5px] font-medium text-white lg:inline">Open Clickora</Link>
        <details className="relative ml-auto lg:hidden">
          <summary className="grid size-9 list-none place-items-center rounded-full bg-white [&::-webkit-details-marker]:hidden" aria-label="Menu"><Icon name="menu" size={16} /></summary>
          <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-white p-2 shadow-pop">
            {NAV.map((item) => <Link key={item.href} href={item.href} className="block rounded-full px-3 py-2 text-[14px]">{item.label}</Link>)}
            <Link href="/login" className="mt-1 block rounded-full bg-brand px-3 py-2 text-center text-[14px] text-white">Open Clickora</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="mt-8">
      <div className="mx-auto grid max-w-[1080px] gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="text-[20px] font-medium">Clickora</p>
          <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-muted">A conversion counts only when it matches a click.</p>
        </div>
        <FooterColumn title="Path" links={NAV.map((item) => [item.label, item.href])} />
        <FooterColumn title="Account" links={[["Sign in", "/login"], ["Documentation", "/docs"], ["Redirect specification", "/click-tracker"], ["Terms", "/terms"], ["Privacy", "/privacy"], ["marketing@clickora.live", "mailto:marketing@clickora.live"]]} />
      </div>
      <p className="mx-auto flex max-w-[1080px] flex-wrap justify-between gap-2 px-5 pb-8 text-[12px] text-faint">
        <span>© {new Date().getFullYear()} Clickora. clickora.live</span>
        <span>302 · no-store · no redirect cookie</span>
      </p>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[12px] font-medium text-faint">{title}</p>
      <ul className="mt-2 space-y-1.5 text-[14px]">
        {links.map(([label, href]) => <li key={href}><Link href={href} className="text-muted hover:text-ink">{label}</Link></li>)}
      </ul>
    </div>
  );
}

export function PublicPage({ title, eyebrow, intro, children }: { title: string; eyebrow?: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas">
      <MarketingNav />
      <div className="mx-auto max-w-2xl px-5 py-14">
        {eyebrow ? <p className="text-[13px] font-medium text-brand">{eyebrow}</p> : null}
        <h1 className="mt-2 text-[2.6rem] font-medium leading-tight">{title}</h1>
        {intro ? <div className="mt-3 text-[16px] leading-relaxed text-muted">{intro}</div> : null}
      </div>
      <main className="mx-auto max-w-2xl px-5 pb-8 text-[16px] leading-relaxed [&_a]:text-brand [&_code]:rounded-md [&_code]:bg-white [&_code]:px-1.5 [&_code]:font-mono [&_code]:text-[13px] [&_h2]:mt-8 [&_h2]:text-[1.4rem] [&_h2]:font-medium [&_p]:mt-2">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
