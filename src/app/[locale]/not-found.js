import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <main className="band min-h-svh grid place-items-center text-center">
      <div>
        <p className="eyebrow text-muted-dark mb-4">404</p>
        <h1 className="text-display font-display mb-6">{t("title")}</h1>
        <p className="text-paper/70 mb-10">{t("text")}</p>
        <Link href="/" className="bg-paper text-ink px-6 py-3">{t("back")}</Link>
      </div>
    </main>
  );
}