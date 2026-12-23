import { LegalDocument } from "@/components/LegalDocument";
import { useTranslation } from "@/hooks/useTranslation";

export default function PrivacyPolicy() {
  const { t } = useTranslation();
  return <LegalDocument doc="privacy" seoTitle={t('meta.pages.privacyPolicy')} canonical="/privacy-policy" />;
}
