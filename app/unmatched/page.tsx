import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "Unmatched" };
export default function Page() {
  return (
    <PublicPage eyebrow="Unmatched" title="Some claims are logged and then left out." intro={<p>Not every postback becomes money.</p>}>
      <p>An unknown click id is not paid. A transaction id is stored once per offer; sending it again is logged and does not create a second conversion. A postback outside the click’s attribution window does not match.</p>
      <p>A bad redirect target, a private address, or an uncertified nested tracker returns HTTP 400 and does not send the visitor on. Bot bursts, blocked IPs, and datacenter addresses can be flagged or rejected. Google’s own ad checkers are flagged, not rejected, so a review takes the same hop as a visitor.</p>
    </PublicPage>
  );
}
