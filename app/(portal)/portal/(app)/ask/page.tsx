import { AskChat } from "@/components/portal/AskChat";
import { PageHead } from "@/components/portal/ui";

export const metadata = { title: "Ask the portal" };

export default function AskPage() {
  return (
    <>
      <PageHead title="Ask the portal" sub="Questions in plain Spanish or English about your leads, calendar, refills and website. Claude only sees references (PMS-…), never names, phones or messages." />
      {!process.env.ANTHROPIC_API_KEY && (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Not set up yet: add <code>ANTHROPIC_API_KEY</code> in Vercel and redeploy.</div>
      )}
      <AskChat />
    </>
  );
}
