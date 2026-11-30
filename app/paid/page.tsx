import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "Paid" };
export default function Page() {
  return (
    <PublicPage eyebrow="Paid" title="A payout is a batch of matched, approved conversions." intro={<p>Reports are in IST. Flagged and blocked clicks stay out of the totals.</p>}>
      <p>Group by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. A row opens to the clicks and conversions behind it. CSV exports follow the filters on screen.</p>
      <p>Statements take approved conversions that are not already on a paid statement. A reversal is refused once that statement is paid. The public site does not publish a revenue total.</p>
    </PublicPage>
  );
}
