import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/useTranslation";
import { SEO } from "@/components/SEO";
import {
  Target,
  TrendingUp,
  Shield,
  Heart,
  Car,
  Mail
} from "lucide-react";

const getValues = (t: any) => [
  {
    icon: Shield,
    title: t('about.values.trustTransparency'),
    description: t('about.values.trustTransparencyDesc')
  },
  {
    icon: Heart,
    title: t('about.values.customerFirst'),
    description: t('about.values.customerFirstDesc')
  },
  {
    icon: Target,
    title: t('about.values.qualityAssurance'),
    description: t('about.values.qualityAssuranceDesc')
  },
  {
    icon: TrendingUp,
    title: t('about.values.innovation'),
    description: t('about.values.innovationDesc')
  }
];

// Team data now comes from translations

// Milestones data now comes from translations

export default function About() {
  const { t } = useTranslation();
  const values = getValues(t);
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background">
      <SEO title={t('meta.pages.about')} canonical="/about" />
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 to-car-blue/10 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            {t('about.content.heroTitle')}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            {t('about.content.heroSubtitle')}
          </p>
          <Button size="lg" className="mr-4" onClick={() => navigate('/cars')}>
            {t('about.content.browseCars')}
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
            {t('about.content.contactUs')}
          </Button>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{t('about.content.missionTitle')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t('about.content.missionContent')}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.content.missionDescription')}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{t('about.content.visionTitle')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t('about.content.visionContent')}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.content.visionDescription')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('about.content.valuesTitle')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('about.content.valuesDescription')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('about.content.ctaTitle')}
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            {t('about.content.ctaDescription')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" onClick={() => navigate('/cars')}>
              <Car className="h-5 w-5 mr-2" />
              {t('about.content.browseCars')}
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
              <Mail className="h-5 w-5 mr-2" />
              {t('about.content.contactUs')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
