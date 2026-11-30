import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "Matched" };
export default function Page() {
  return (
    <PublicPage eyebrow="Matched" title="Matched means the click id was already ours." intro={<p>The advertiser calls a private postback. GET or POST. click_id, txid, goal, payout, revenue, status.</p>}>
      <p>Clickora finds the click, attaches the conversion to that offer and affiliate, and applies the goal payout. The call is logged. If the affiliate set a postback, it fires after a counted conversion.</p>
      <p>An approved conversion is the only one that enters revenue, payout, and profit. Profit is revenue minus payout.</p>
    </PublicPage>
  );
}
