import { LegalDocument } from "@/components/LegalDocument";
import { useTranslation } from "@/hooks/useTranslation";

export default function TermsOfService() {
  const { t } = useTranslation();
  return <LegalDocument doc="terms" seoTitle={t('meta.pages.termsOfService')} canonical="/terms-of-service" />;
}
