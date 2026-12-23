import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { ArrowLeft, Building2, CheckCircle, Clock, Globe, MapPin, Phone } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CarCard } from "@/components/CarCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { SEO } from "@/components/SEO";
import { GET_CARS, GET_DEALER_PROFILES, type Car } from "@/lib/graphql/operations";
import {
  dealerAddressLine,
  vehicleCategory,
  websiteHref,
  type PublicDealerProfile,
  type VehicleCategory,
} from "@/lib/dealer-profile";

const FILTER_LABELS: Record<VehicleCategory, string> = {
  car: "dealer.filterCars",
  motorcycle: "dealer.filterMotorcycles",
  truck: "dealer.filterTrucks",
};

// The theme's primary colour does not resolve in this Tailwind 3 setup, so use black
const SOLID_BUTTON = "bg-primary text-white hover:bg-primary/90 hover:text-white";

export default function DealerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<"all" | VehicleCategory>("all");

  // Cache-first on purpose: the server allows only a few calls of each query a minute
  const dealers = useQuery<{ getApprovedDealers: PublicDealerProfile[] }>(GET_DEALER_PROFILES);
  // Unapproved, inactive and non-dealer accounts are not in this list
  const dealer = dealers.data?.getApprovedDealers?.find((d) => d.id === id);

  const listings = useQuery<{ getCars: Car[] }>(GET_CARS, {
    variables: { filters: { sellerId: id } },
    skip: !dealer,
    fetchPolicy: "cache-and-network",
  });

  const goToDealers = () => navigate("/registered-dealers");

  if (!dealer) {
    if (dealers.loading) {
      return (
        <div className="min-h-screen bg-muted/30 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-zinc-100 rounded-2xl">
          <CardHeader>
            <CardTitle>{dealers.error ? t("common.error") : t("dealer.notFound")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground">
              {dealers.error ? t("dealer.loadFailed") : t("dealer.notFoundDescription")}
            </p>
            {dealers.error && (
              <Button onClick={() => dealers.refetch()} className={`w-full rounded-full ${SOLID_BUTTON}`}>
                {t("common.retry")}
              </Button>
            )}
            <Button
              onClick={goToDealers}
              variant="outline"
              className={`w-full rounded-full ${dealers.error ? "" : SOLID_BUTTON}`}
            >
              {t("dealer.browseDealers")}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const name = dealer.dealerName || t("common.dealer");
  const address = dealerAddressLine(dealer);
  const phone = dealer.dealerPhoneNumber?.trim();
  const website = websiteHref(dealer.dealerWebsite);
  const workingHours = dealer.dealerWorkingHours ?? [];
  const services = dealer.dealerServices ?? [];
  const hasDetails = Boolean(
    address || phone || website || dealer.dealerDescription || workingHours.length || services.length,
  );

  const cars = listings.data?.getCars;
  const categories = (Object.keys(FILTER_LABELS) as VehicleCategory[]).filter((category) =>
    cars?.some((car) => vehicleCategory(car.vehicleType) === category),
  );
  const filter = activeFilter !== "all" && categories.includes(activeFilter) ? activeFilter : "all";
  const visibleCars = (cars ?? []).filter(
    (car) => filter === "all" || vehicleCategory(car.vehicleType) === filter,
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <SEO
        title={name}
        description={dealer.dealerDescription || undefined}
        canonical={`/dealer/${dealer.id}`}
      />

      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-6">
            <Button
              variant="ghost"
              onClick={goToDealers}
              className="bg-white/10 text-muted-foreground hover:bg-white/20 rounded-full px-6 py-2"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t("dealer.backToDealers")}
            </Button>
          </div>

          <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-4">
            <div className="h-24 w-24 rounded-2xl overflow-hidden bg-white border border-zinc-100 flex items-center justify-center">
              {dealer.dealerLogoUrl ? (
                <img src={dealer.dealerLogoUrl} alt={name} className="h-full w-full object-contain" />
              ) : (
                <Building2 className="h-10 w-10 text-muted-foreground" />
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground break-words max-w-full">
              {name}
            </h1>
            <Badge variant="secondary" className="rounded-full">
              <CheckCircle className="h-3 w-3 mr-1" />
              {t("carDetail.seller.verified")}
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {hasDetails && (
            <Card className="mb-8 border-zinc-100 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">{t("dealer.information")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {dealer.dealerDescription && (
                  <p className="text-muted-foreground whitespace-pre-line break-words">
                    {dealer.dealerDescription}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {address && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 font-medium">
                        <MapPin className="h-4 w-4 text-primary" />
                        {t("common.location")}
                      </div>
                      <div className="text-muted-foreground break-words">{address}</div>
                    </div>
                  )}
                  {phone && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 font-medium">
                        <Phone className="h-4 w-4 text-primary" />
                        {t("common.phone")}
                      </div>
                      <a
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="text-muted-foreground hover:text-primary"
                      >
                        {phone}
                      </a>
                    </div>
                  )}
                  {website && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 font-medium">
                        <Globe className="h-4 w-4 text-primary" />
                        {t("dealer.website")}
                      </div>
                      <a
                        href={website}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-muted-foreground hover:text-primary break-all"
                      >
                        {dealer.dealerWebsite}
                      </a>
                    </div>
                  )}
                  {workingHours.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 font-medium">
                        <Clock className="h-4 w-4 text-primary" />
                        {t("dealer.businessHours")}
                      </div>
                      <div className="text-muted-foreground text-sm space-y-1">
                        {workingHours.map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {services.length > 0 && (
                  <div className="space-y-2">
                    <div className="font-medium">{t("dealer.services")}</div>
                    <div className="flex flex-wrap gap-2">
                      {services.map((service) => (
                        <Badge key={service} variant="outline" className="rounded-full">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Inventory */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">{t("dealer.vehicleInventory")}</h2>
              {cars && cars.length > 0 && (
                <p className="text-muted-foreground">
                  {t("dealer.listingsCount", { count: visibleCars.length })}
                </p>
              )}
            </div>
            {categories.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {(["all", ...categories] as const).map((option) => (
                  <Button
                    key={option}
                    variant="outline"
                    size="sm"
                    aria-pressed={filter === option}
                    className={`rounded-full ${filter === option ? SOLID_BUTTON : ""}`}
                    onClick={() => setActiveFilter(option)}
                  >
                    {t(option === "all" ? "dealer.filterAll" : FILTER_LABELS[option])}
                  </Button>
                ))}
              </div>
            )}
          </div>

          {!cars && listings.loading ? (
            <div className="flex justify-center py-16">
              <LoadingSpinner />
            </div>
          ) : !cars ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">{t("dealer.listingsLoadFailed")}</p>
              <Button variant="outline" onClick={() => listings.refetch()} className="rounded-full">
                {t("common.retry")}
              </Button>
            </div>
          ) : cars.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">{t("dealer.noListings")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
