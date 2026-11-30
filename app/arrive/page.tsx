import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "Arrive" };
export default function Page() {
  return (
    <PublicPage eyebrow="Arrive" title="The click is stored, then the visitor is sent." intro={<p>Click domain: clickora.live.</p>}>
      <p>A tracking link is <code>https://clickora.live/t/CODE</code>. Smart links use /s/CODE. The ordinary response is HTTPS and HTTP 302 to the landing page on the offer. Caps, country, device, and schedule are decided first. There is no Clickora page in between, no redirect cookie, and the response is not cached.</p>
      <p>If Google sends force_transparent=true and redirection_url, the Location is that address plus only click_id and campaign_id. The full parameter list is the <Link href="/click-tracker">redirect specification</Link>.</p>
    </PublicPage>
  );
}
