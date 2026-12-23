import { LegalDocument } from "@/components/LegalDocument";
import { useTranslation } from "@/hooks/useTranslation";

export default function Accessibility() {
  const { t } = useTranslation();
  return <LegalDocument doc="accessibility" seoTitle={t('meta.pages.accessibility')} canonical="/accessibility" />;
}
