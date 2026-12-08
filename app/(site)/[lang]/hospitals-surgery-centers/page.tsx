import { AudiencePage, audienceMeta } from "@/components/AudiencePage";
import type { Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return audienceMeta(lang, "hospital_asc");
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  return <AudiencePage lang={lang} k="hospital_asc" />;
}
