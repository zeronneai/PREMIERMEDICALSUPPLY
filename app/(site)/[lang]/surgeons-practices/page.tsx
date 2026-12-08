import { AudiencePage, audienceMeta } from "@/components/AudiencePage";
import type { Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return audienceMeta(lang, "surgeon_practice");
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  return <AudiencePage lang={lang} k="surgeon_practice" />;
}
