import { HomePage } from "@/components/home-page";
import { getServerLocale } from "@/lib/server-locale";

export default async function IndexPage() {
  const locale = await getServerLocale();
  return <HomePage locale={locale} />;
}
