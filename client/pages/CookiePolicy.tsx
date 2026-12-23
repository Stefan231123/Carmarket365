import { LegalDocument } from "@/components/LegalDocument";
import { useTranslation } from "@/hooks/useTranslation";

export default function CookiePolicy() {
  const { t } = useTranslation();
  return <LegalDocument doc="cookies" seoTitle={t('meta.pages.cookiePolicy')} canonical="/cookie-policy" />;
}
