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

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  return (
    <div className="bg-canvas text-ink">
      <MarketingNav />
      <main>
        <section className="mx-auto max-w-[1080px] px-5 pb-4 pt-14">
          <p className="text-[13px] font-medium text-brand">clickora.live</p>
          <h1 className="mt-3 max-w-3xl text-[3rem] font-medium leading-[1.05] sm:text-[4.2rem]">A conversion is either matched, or it is not.</h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">Clickora is built around that decision. The click is the proof. The postback is the claim. Only a claim that finds its click is counted. The timeline below is the whole product, not a slogan.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/login" className="rounded-full bg-brand px-4 py-2.5 text-[14px] font-medium text-white">Open Clickora</Link>
            <a href="#arrive" className="rounded-full bg-white px-4 py-2.5 text-[14px]">Follow one conversion</a>
          </div>
        </section>

        <ol className="mx-auto mt-10 max-w-[1080px] px-5">
          <li id="arrive" className="grid gap-6 border-t border-brand/30 py-12 lg:grid-cols-[4rem_1fr_1fr]">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-[14px] font-medium text-white">1</span>
            <div>
              <h2 className="text-[1.8rem] font-medium leading-tight">A click arrives, and is stored before anyone is sent on.</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">The link is clickora.live/t/CODE. Smart links use /s/CODE and pick among offers by weight. Clickora checks status, daily cap, country, device, and schedule, writes the click, and answers with HTTPS and HTTP 302. No page in between. No redirect cookie. The response is not cached and sends HSTS.</p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">A normal link, without Google’s parameters, still goes to the landing URL saved on the offer. sub1 to sub10, source, and the parameters on the link stay with the click.</p>
              <p className="mt-3"><Link href="/arrive" className="text-[14px] font-medium text-brand">The arrival</Link></p>
            </div>
            <ul className="rounded-3xl bg-white p-5 text-[14px]">
              {["Click id", "Time", "IP and user agent", "Device and operating system", "Country, city, and ISP when the lookup returns them", "Referrer", "Offer and affiliate", "sub1–sub10 and source"].map((item) => (
                <li key={item} className="border-b border-border py-2 last:border-b-0">{item}</li>
              ))}
            </ul>
          </li>

          <li id="claim" className="grid gap-6 border-t border-brand/30 py-12 lg:grid-cols-[4rem_1fr_0.8fr]">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-[14px] font-medium text-white">2</span>
            <div>
              <h2 className="text-[1.8rem] font-medium leading-tight">The advertiser calls back with that click id.</h2>
              <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-muted">Each advertiser has a private postback. GET or POST. click_id, txid, goal, payout, revenue, status. Clickora finds the click, attaches the conversion to that offer and affiliate, and applies the goal’s amounts when a goal is named. The call is logged. If the affiliate set a postback, it fires after a counted conversion. A postback outside the click’s attribution window does not match.</p>
            </div>
            <figure>
              <img src="/photos/clock.jpg" alt="An hourglass on stones, sand still moving from one bulb to the other." className="aspect-square w-full rounded-3xl object-cover" />
              <figcaption className="mt-2 text-[12px] text-faint">Photograph, Unsplash License. The attribution window is a span of time. A postback after it does not match.</figcaption>
              <svg viewBox="0 0 280 72" className="mt-4 h-auto w-full" role="img" aria-label="A click and a postback either meet, or the postback is left unmatched.">
                <rect width="120" height="64" rx="32" fill="#0b7a6a" />
                <text x="60" y="38" textAnchor="middle" fill="#eef8f5" fontFamily="Outfit, sans-serif" fontSize="16">click</text>
                <rect x="160" width="120" height="64" rx="32" fill="none" stroke="#0b7a6a" strokeWidth="2" />
                <text x="220" y="38" textAnchor="middle" fill="#043f37" fontFamily="Outfit, sans-serif" fontSize="16">postback</text>
              </svg>
            </figure>
          </li>

          <li className="border-t border-brand/30 py-12" aria-label="Illustrative match">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-brand">Matched · illustrative · not live traffic</p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ["Clicks", "1", "The click beside the postback."],
                ["Approved conversions", "1", "A claim that found its click."],
                ["Profit", "revenue − payout", "Rejected rows stay at zero."],
              ].map(([label, value, note]) => (
                <div key={label} className="rounded-3xl bg-white px-5 py-5">
                  <dt className="text-[12px] text-faint">{label}</dt>
                  <dd className="mt-2 text-[1.6rem] font-medium leading-none">{value}</dd>
                  <dd className="mt-2 text-[13px] text-muted">{note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 max-w-2xl text-[13px] text-muted">The signed-in match uses these three fields from the database. This row is the shape, not a customer count.</p>
          </li>

          <li id="matched" className="grid gap-6 border-t border-brand/30 py-12 lg:grid-cols-[4rem_1fr]">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-[14px] font-medium text-white">3</span>
            <div>
              <h2 className="text-[1.8rem] font-medium leading-tight">Matched means the click id was already ours.</h2>
              <div className="mt-6 overflow-x-auto rounded-3xl bg-white">
                <table className="w-full min-w-[640px] text-left text-[14px]">
                  <thead>
                    <tr className="text-[12px] uppercase tracking-[0.08em] text-faint">{["Claim", "Result"].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {[
                      ["Known click, new order id", "Conversion stored. It can be approved."],
                      ["Same order id, same offer, again", "Logged. Not a second conversion. Not paid again."],
                      ["Unknown click id", "Logged. Not paid."],
                      ["Rejected status", "Kept, at zero. It does not enter revenue or payout."],
                    ].map((row) => (
                      <tr key={row[0]} className="border-t border-border">
                        {row.map((cell) => <td key={cell} className="px-5 py-3 align-top">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[13px] text-muted">These rows describe the rule. They are not a live order log.</p>
              <p className="mt-3 flex gap-4 text-[14px] font-medium"><Link href="/matched" className="text-brand">Matched</Link><Link href="/unmatched" className="text-brand">Unmatched</Link></p>
            </div>
          </li>

          <li id="paid" className="grid gap-6 border-t border-brand/30 py-12 lg:grid-cols-[4rem_1fr_0.8fr]">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-[14px] font-medium text-white">4</span>
            <div>
              <h2 className="text-[1.8rem] font-medium leading-tight">Approved money is the only money.</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">Reports are in IST. Group by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. A row opens to the clicks and conversions behind it. CSV follows the filters. Flagged and blocked clicks stay out of the totals. Profit is revenue minus payout. The public site does not publish a revenue total.</p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">A payout is a batch of approved conversions that are not already on a paid statement. A reversal is refused once that statement is paid. You can set a custom payout per affiliate on an offer. If you do not, the offer’s payout is used.</p>
              <p className="mt-3"><Link href="/paid" className="text-[14px] font-medium text-brand">How a payout is built</Link></p>
            </div>
            <p className="rounded-3xl bg-night p-6 text-[1.5rem] font-medium leading-snug text-night-text">revenue − payout = profit</p>
          </li>

          <li id="quality" className="grid gap-6 border-t border-brand/30 py-12 lg:grid-cols-[4rem_1fr]">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-[14px] font-medium text-white">5</span>
            <div>
              <h2 className="text-[1.8rem] font-medium leading-tight">Some clicks are marked and kept out of the match.</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["Bot and headless agents", "Known bot, spider, crawler, and headless user agents are caught on the click."],
                  ["Bursts", "Too many clicks from one IP on one offer inside the window can be flagged or blocked."],
                  ["Block list", "An IP on the list does not reach the advertiser."],
                  ["Datacenter addresses", "They can be flagged and left out of the totals."],
                  ["Google’s checkers", "Flagged, not rejected, so a review takes the same hop as a visitor."],
                  ["Bad redirect targets", "A private address or an uncertified nested tracker returns HTTP 400 and does not send the visitor on."],
                ].map(([title, body]) => (
                  <div key={title} className="rounded-3xl bg-white p-5">
                    <h3 className="text-[16px] font-medium">{title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted">{body}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[14.5px] text-muted">Flagged rows stay visible to the publisher and the advertiser. They do not enter the numbers a payout is built from.</p>
            </div>
          </li>

          <li id="rooms" className="grid gap-6 border-t border-brand/30 py-12 lg:grid-cols-[4rem_1fr]">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-[14px] font-medium text-white">6</span>
            <div>
              <h2 className="text-[1.8rem] font-medium leading-tight">Three rooms. The match is the same.</h2>
              <div className="mt-6 overflow-x-auto rounded-3xl bg-white">
                <table className="w-full min-w-[640px] text-left text-[14px]">
                  <thead>
                    <tr className="text-[12px] uppercase tracking-[0.08em] text-faint">{["", "Admin", "Affiliate", "Advertiser"].map((h) => <th key={h || "c"} className="px-5 py-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {[
                      ["Offers", "Create and assign", "Only what was opened", "Their own"],
                      ["Clicks", "Every row", "Their own", "Their offers"],
                      ["Conversions", "Every row", "Their own", "Pending on their offers"],
                      ["Postbacks", "Both logs", "Their URL", "A private URL"],
                      ["Reports", "Every group and CSV", "Their results", "Their results"],
                      ["Rules and pay", "Full control", "See flagged traffic", "See flagged traffic"],
                    ].map((row) => (
                      <tr key={row[0]} className="border-t border-border">
                        {row.map((cell) => <td key={cell} className="px-5 py-3">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3"><Link href="/rooms" className="text-[14px] font-medium text-brand">The rooms</Link></p>
            </div>
          </li>

          <li id="google" className="grid gap-6 border-t border-brand/30 py-12 lg:grid-cols-[4rem_1fr]">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-[14px] font-medium text-white">7</span>
            <div className="rounded-3xl bg-night p-6 text-night-text sm:p-8">
              <h2 className="text-[1.8rem] font-medium leading-tight">If Google sends the landing address, that is where the 302 goes.</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-night-muted">force_transparent=true before redirection_url. The Location is that address plus only click_id and campaign_id. No page in between. No cookie. Cache-Control: no-store. /t/ and /s/ both. Clickora is not a certified tracker until Google says so.</p>
              <pre className="mt-5 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-night-text">{`GET /t/CODE?force_transparent=true&redirection_url={lpurl}
HTTP/1.1 302
Cache-Control: no-store
Location: {lpurl}&click_id=…&campaign_id=…`}</pre>
              <Link href="/click-tracker" className="mt-4 inline-block text-[14px] text-white">Redirect specification</Link>
            </div>
          </li>
        </ol>

        <section className="mx-auto max-w-[1080px] px-5 py-8">
          <h2 className="text-[1.8rem] font-medium">Questions</h2>
          <div className="mt-4 divide-y divide-border rounded-3xl bg-white px-5">
            {[
              ["Who can open Clickora?", "There is no public sign-up. Write to marketing@clickora.live. The legal entity name for clickora.live is not confirmed yet."],
              ["Where is a match stored?", "In Clickora’s own database. It is not stored in another product’s database. The privacy page lists the fields."],
              ["What stops a double payment?", "The transaction id is stored once per offer. The repeat is logged and does not create a second conversion."],
              ["Is Clickora certified?", "No. Google decides that. This page describes the match and the redirect."],
            ].map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer list-none text-[16px] font-medium [&::-webkit-details-marker]:hidden">{q}</summary>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto flex max-w-[1080px] flex-wrap items-end justify-between gap-6 px-5 py-16">
          <div>
            <h2 className="text-[2.4rem] font-medium leading-tight">Ask for a room.</h2>
            <p className="mt-2 max-w-md text-[15px] text-muted">marketing@clickora.live. The signed-in desk opens on matched conversions, then the clicks still waiting.</p>
          </div>
          <Link href="/login" className="rounded-full bg-brand px-5 py-2.5 text-[14px] font-medium text-white">Sign in</Link>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
