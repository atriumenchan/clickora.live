import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor } from "@/lib/auth";
import { MarketingFooter, MarketingNav } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Clickora · Conversion intelligence",
  description: "Clickora counts a conversion only when it matches a click that already happened.",
};
export const dynamic = "force-dynamic";

const STEPS = [
  ["1", "A click arrives", "A visitor opens clickora.live/t/CODE. Clickora stores an id and sends them on with a 302.", "/arrive"],
  ["2", "The advertiser calls back", "Their postback names that click id and an order id.", "/matched"],
  ["3", "It matches, or it does not", "A known click becomes a conversion. An unknown click id does not. The same order id a second time is logged and not paid again.", "/unmatched"],
  ["4", "Approved money is the only money", "Revenue minus payout is profit. Rejected rows stay visible at zero.", "/paid"],
];

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  return (
    <div className="bg-canvas text-ink">
      <MarketingNav />
      <main className="mx-auto max-w-[760px] px-5 pb-8 pt-12">
        <p className="text-[13px] font-medium text-brand">clickora.live</p>
        <h1 className="mt-3 text-[3rem] font-medium leading-[1.05] sm:text-[3.8rem]">A conversion is either matched, or it is not.</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-muted">Clickora is built around that decision. The click is the proof. The postback is the claim. Only a claim that finds its click is counted.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/login" className="rounded-full bg-brand px-4 py-2.5 text-[14px] font-medium text-white">Open Clickora</Link>
          <Link href="/matched" className="rounded-full bg-white px-4 py-2.5 text-[14px]">See a match</Link>
        </div>
        <ol className="relative mt-14 space-y-0 border-l-2 border-brand/30 pl-8">
          {STEPS.map(([n, title, body, href]) => (
            <li key={n} className="relative pb-10">
              <span className="absolute -left-[41px] grid size-6 place-items-center rounded-full bg-brand text-[12px] font-medium text-white">{n}</span>
              <h2 className="text-[1.45rem] font-medium leading-tight">{title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
              <Link href={href} className="mt-2 inline-block text-[13.5px] font-medium text-brand">Open</Link>
            </li>
          ))}
        </ol>
        <section className="rounded-3xl bg-night p-6 text-night-text">
          <p className="text-[12px] uppercase tracking-[0.14em] text-brand-soft">Google Ads</p>
          <p className="mt-3 text-[16px] leading-relaxed text-night-muted">If the link carries force_transparent=true and redirection_url, the 302 goes to that landing address plus only click_id and campaign_id. No page in between. No cookie. Cache-Control: no-store. /t/ and /s/ both. Private addresses and uncertified nested trackers return 400. Clickora is not a certified tracker until Google says so.</p>
          <Link href="/click-tracker" className="mt-4 inline-block text-[14px] text-white">Redirect specification</Link>
        </section>
        <p className="mt-10 text-[15px] text-muted">No public sign-up. Write to marketing@clickora.live. The legal entity name for clickora.live is not confirmed yet.</p>
      </main>
      <MarketingFooter />
    </div>
  );
}
