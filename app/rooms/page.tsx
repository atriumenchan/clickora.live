import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "Rooms" };
export default function Page() {
  return (
    <PublicPage eyebrow="Rooms" title="Three rooms. The match is the same." intro={<p>There is no public registration.</p>}>
      <p>Admins see every click and conversion, build offers, and make statements. Affiliates see their offers, conversions, flagged traffic, and their postback. Advertisers see their offers, pending conversions, and their private postback URL.</p>
      <p>Write to <a href="mailto:marketing@clickora.live">marketing@clickora.live</a>. The legal entity name is not confirmed yet. Rotate the development password before a public launch.</p>
    </PublicPage>
  );
}
