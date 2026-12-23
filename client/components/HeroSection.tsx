import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "./ui/select";
import { Card } from "./ui/card";
import { Search, Car, Bike, Truck } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useLocationName } from '@/hooks/useLocationName';
import { CAR_MAKES_SORTED, POPULAR_MAKE_NAMES, CAR_MODELS_BY_MAKE, MOTORCYCLE_MAKES_SORTED, POPULAR_MOTORCYCLE_MAKES, MOTORCYCLE_MODELS_BY_MAKE, TRUCK_MAKES_SORTED, POPULAR_TRUCK_MAKES, TRUCK_MODELS_BY_MAKE } from "@shared/car-data";
import { useCountry } from "@/contexts/CountryContext";
import { getLocationsForCountry } from "@shared/locations";

export interface SearchFormData {
  vehicleType: 'cars' | 'motorbikes' | 'trucks';
  make: string;
  model: string;
  priceFrom: string;
  priceTo: string;
  yearFrom: string;
  mileage: string;
  location: string;
}

interface HeroSectionProps {
  onAdvancedSearchClick?: () => void;
  onSearchCarsClick?: (searchData: SearchFormData) => void;
}

export function HeroSection({ onAdvancedSearchClick, onSearchCarsClick }: HeroSectionProps) {
  const { t } = useTranslation();
  const locationName = useLocationName();
  const { country } = useCountry();
  const municipalities = getLocationsForCountry(country?.code || 'mk');
  
  const [searchForm, setSearchForm] = useState<SearchFormData>({
    vehicleType: 'cars',
    make: '',
    model: '',
    priceFrom: '',
    priceTo: '',
    yearFrom: '',
    mileage: '',
    location: ''
  });

  const vehicleTypes = [
    { id: 'cars' as const, label: t('hero.vehicleTypes.cars'), icon: Car },
    { id: 'motorbikes' as const, label: t('hero.vehicleTypes.motorbikes'), icon: Bike },
    { id: 'trucks' as const, label: t('hero.vehicleTypes.trucks'), icon: Truck },
  ];
  const activeTypeLabel = vehicleTypes.find(v => v.id === searchForm.vehicleType)?.label ?? 'Cars';

  const handleFormChange = (field: keyof SearchFormData, value: string) => {
    if (field === 'vehicleType') {
      setSearchForm(prev => ({ ...prev, vehicleType: value as SearchFormData['vehicleType'], make: '', model: '' }));
    } else if (field === 'make') {
      setSearchForm(prev => ({ ...prev, make: value, model: '' }));
    } else {
      setSearchForm(prev => ({ ...prev, [field]: value }));
    }
  };

  const isMotorbike = searchForm.vehicleType === 'motorbikes';
  const isTruck = searchForm.vehicleType === 'trucks';
  const activeMakes = isMotorbike ? MOTORCYCLE_MAKES_SORTED : isTruck ? TRUCK_MAKES_SORTED : CAR_MAKES_SORTED;
  const activePopularMakes = isMotorbike ? POPULAR_MOTORCYCLE_MAKES : isTruck ? POPULAR_TRUCK_MAKES : POPULAR_MAKE_NAMES;
  const activeModelsMap = isMotorbike ? MOTORCYCLE_MODELS_BY_MAKE : isTruck ? TRUCK_MODELS_BY_MAKE : CAR_MODELS_BY_MAKE;

  const availableModels = searchForm.make && searchForm.make !== 'any-make'
    ? (activeModelsMap[searchForm.make] || [])
    : [];

  const handleSearch = () => {
    if (onSearchCarsClick) {
      onSearchCarsClick(searchForm);
    }
  };

  return (
    <section className="py-10 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl mb-3 text-foreground">
            {t('hero.title')}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>
        </div>

        <Card className="max-w-5xl mx-auto p-4 sm:p-6 md:p-8 rounded-2xl border border-zinc-100 shadow-xl bg-white">
          {/* Vehicle Type Selector — single row that keeps all three tabs
              visible on narrow screens instead of wrapping "Камиони" underneath. */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full p-1 w-full sm:w-auto">
              {vehicleTypes.map((type) => {
                const IconComponent = type.icon;
                const isActive = searchForm.vehicleType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => handleFormChange('vehicleType', type.id)}
                    aria-pressed={isActive}
                    className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-3 min-h-[44px] rounded-full transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'bg-zinc-100 text-muted-foreground hover:bg-zinc-200'
                    }`}
                  >
                    <IconComponent className="h-4 w-4 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium whitespace-nowrap">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm mb-2 text-muted-foreground">{t('hero.searchForm.make') || 'Марка'}</label>
              <Select value={searchForm.make} onValueChange={(value) => handleFormChange('make', value)}>
                <SelectTrigger className="h-12 bg-zinc-100 rounded-full border-none focus-visible:ring-0">
                  <SelectValue placeholder={t('hero.searchForm.anyMake') || 'Која било марка'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any-make">{t('hero.searchForm.anyMake')}</SelectItem>
                  {activeMakes.map((make, idx) => (
                    <React.Fragment key={make}>
                      {idx === activePopularMakes.length && <SelectSeparator />}
                      <SelectItem value={make}>{make}</SelectItem>
                    </React.Fragment>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-muted-foreground">{t('hero.searchForm.model') || 'Модел'}</label>
              <Select value={searchForm.model} onValueChange={(value) => handleFormChange('model', value)}>
                <SelectTrigger className="h-12 bg-zinc-100 rounded-full border-none focus-visible:ring-0">
                  <SelectValue placeholder={t('hero.searchForm.anyModel') || 'Кој било модел'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any-model">{t('hero.searchForm.anyModel')}</SelectItem>
                  {availableModels.map(model => (
                    <SelectItem key={model} value={model}>{model}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-muted-foreground">{t('hero.searchForm.priceFrom') || 'Цена од'}</label>
              <Select value={searchForm.priceFrom} onValueChange={(value) => handleFormChange('priceFrom', value)}>
                <SelectTrigger className="h-12 bg-zinc-100 rounded-full border-none focus-visible:ring-0">
                  <SelectValue placeholder={t('hero.searchForm.minPrice') || 'Мин цена'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no-min">{t('hero.searchForm.noMin')}</SelectItem>
                  <SelectItem value="1000">€1,000</SelectItem>
                  <SelectItem value="5000">€5,000</SelectItem>
                  <SelectItem value="10000">€10,000</SelectItem>
                  <SelectItem value="20000">€20,000</SelectItem>
                  <SelectItem value="30000">€30,000</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-muted-foreground">{t('hero.searchForm.priceTo') || 'Цена до'}</label>
              <Select value={searchForm.priceTo} onValueChange={(value) => handleFormChange('priceTo', value)}>
                <SelectTrigger className="h-12 bg-zinc-100 rounded-full border-none focus-visible:ring-0">
                  <SelectValue placeholder={t('hero.searchForm.maxPrice') || 'Макс цена'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no-max">{t('hero.searchForm.noMax')}</SelectItem>
                  <SelectItem value="10000">€10,000</SelectItem>
                  <SelectItem value="20000">€20,000</SelectItem>
                  <SelectItem value="30000">€30,000</SelectItem>
                  <SelectItem value="50000">€50,000</SelectItem>
                  <SelectItem value="100000">€100,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm mb-2 text-muted-foreground">{t('hero.searchForm.yearFrom')}</label>
              <Select value={searchForm.yearFrom} onValueChange={(value) => handleFormChange('yearFrom', value)}>
                <SelectTrigger className="h-12 bg-zinc-100 rounded-full border-none focus-visible:ring-0">
                  <SelectValue placeholder={t('hero.searchForm.minYear')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any-year">{t('hero.searchForm.anyYear')}</SelectItem>
                  {Array.from({length: 15}, (_, i) => new Date().getFullYear() - i).map(year => (
                    <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-muted-foreground">{t('hero.searchForm.mileage')}</label>
              <Select value={searchForm.mileage} onValueChange={(value) => handleFormChange('mileage', value)}>
                <SelectTrigger className="h-12 bg-zinc-100 rounded-full border-none focus-visible:ring-0">
                  <SelectValue placeholder={t('hero.searchForm.maxMileage')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any-mileage">{t('hero.searchForm.anyMileage')}</SelectItem>
                  <SelectItem value="50000">50,000 km</SelectItem>
                  <SelectItem value="100000">100,000 km</SelectItem>
                  <SelectItem value="150000">150,000 km</SelectItem>
                  <SelectItem value="200000">200,000 km</SelectItem>
                  <SelectItem value="250000">250,000 km</SelectItem>
                  <SelectItem value="300000">300,000 km</SelectItem>
                  <SelectItem value="500000">500,000 km</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-muted-foreground">{t('hero.searchForm.location')}</label>
              <Select value={searchForm.location} onValueChange={(value) => handleFormChange('location', value)}>
                <SelectTrigger className="h-12 bg-zinc-100 rounded-full border-none focus-visible:ring-0">
                  <SelectValue placeholder={t('hero.searchForm.enterLocation')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any-location">{t('hero.searchForm.anyLocation') || 'Која било локација'}</SelectItem>
                  {municipalities.map(m => (
                    <SelectItem key={m.value} value={m.value}>{locationName(m.value)}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Button size="lg" onClick={handleSearch} className="bg-primary text-white hover:bg-primary/90 px-8 h-12 rounded-full shadow-md">
              <Search className="h-4 w-4 mr-2" />
              {t('hero.searchButton')}
            </Button>
            <button onClick={onAdvancedSearchClick} className="text-sm text-foreground/70 underline-offset-4 hover:underline">
              {t('hero.advancedSearch')}
            </button>
          </div>
        </Card>

        <p className="text-center text-muted-foreground mt-8">
          {t('hero.availableCars')}
        </p>
      </div>
    </section>
  );
}
