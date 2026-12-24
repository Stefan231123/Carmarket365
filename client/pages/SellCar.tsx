import { describeServerError } from '@/lib/server-error';
import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useCountry } from "@/contexts/CountryContext";
import { useTranslation } from "@/hooks/useTranslation";
import { useLocationName } from '@/hooks/useLocationName';
import { SEO } from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Car, Truck, Bike, Camera, Upload, Euro, CheckCircle, AlertCircle, Check, ChevronsUpDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ImageUpload from "@/components/ImageUpload";
import { trackEvent } from "@/components/Analytics";
import { apiClient } from '@shared/api-client';
import { uploadImage } from '@/lib/image-upload';
import { CAR_MAKES_SORTED, POPULAR_MAKE_NAMES, getModelsForMake, MOTORCYCLE_MAKES_SORTED, POPULAR_MOTORCYCLE_MAKES, getMotorcycleModelsForMake, MOTORCYCLE_BODY_TYPES, TRUCK_MAKES_SORTED, POPULAR_TRUCK_MAKES, getTruckModelsForMake, TRUCK_BODY_TYPES, CAR_BODY_TYPES, GEARS_OPTIONS, MOTORCYCLE_COOLING_TYPES, MOTORCYCLE_STARTER_TYPES, MOTORCYCLE_LICENSE_CLASSES, MOTORCYCLE_CYLINDER_TYPES } from '@shared/car-data';
import { getLocationsForCountry, locationKeywords } from '@shared/locations';
import { EQUIPMENT_CATEGORIES, EQUIPMENT_CATEGORY_LABELS, getEquipmentLabel, type EquipmentLang } from '@shared/equipmentOptions';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { useSafeAuth } from '@/contexts/AuthContextSafe';

type VehicleType = 'car' | 'truck' | 'motorbike' | null;

interface VehicleDetails {
  type: VehicleType;
  make: string;
  model: string;
  year: string;
  mileage: string;
  condition: string;
  fuelType: string;
  transmission: string;
  exteriorColor: string;
  interiorColor: string;
  price: string;
  description: string;
  features: string[];
  location: string;
  countryCode: string; // Country where the car is being sold
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  images: any[]; // Will store image files for upload
  bodyType: string;
  engineSizeFrom: string;
  engineSizeTo: string;
  horsePower: string;
  doors: string;
  seats: string;
  drivetrain: string;
  safetyFeatures: string[];
  fuelConsumption: string;
  emissionClass: string;
  warrantyMonths: string;
  previousOwners: string;
  hadAccident: string;
  nonSmokingVehicle: boolean;
  fullServiceHistory: boolean;
  allowTestDrive: boolean;
  acceptsTradeIn: boolean;
  priceNegotiable: boolean;
  upholsteryType: string;
  paintWorkType: string;
  co2Emissions: string;
  numberOfGears: string;
  weight: string;
  // Motorcycle-specific
  coolingType: string;
  starterType: string;
  licenseClass: string;
  cylinders: string;
}

const SELL_CAR_DRAFT_KEY = 'sellcar_draft';

function loadDraft(): Partial<VehicleDetails> | null {
  try {
    const raw = localStorage.getItem(SELL_CAR_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Never restore image files (they can't be serialized)
    delete parsed.images;
    return parsed;
  } catch {
    return null;
  }
}

export default function SellCar() {
  const navigate = useNavigate();
  const { country } = useCountry();
  const { t, currentLanguage } = useTranslation();
  const { user } = useSafeAuth();
  const locationName = useLocationName();
  const equipLang: EquipmentLang = (['en', 'mk', 'sq'].includes(currentLanguage) ? currentLanguage : 'en') as EquipmentLang;
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [uploadProgress, setUploadProgress] = useState('');
  const [locationOpen, setLocationOpen] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);
  const locations = getLocationsForCountry(country?.code || 'mk');
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [vehicleDetails, setVehicleDetails] = useState<VehicleDetails>(() => {
    const draft = loadDraft();
    if (draft && Object.keys(draft).some(k => draft[k as keyof typeof draft])) {
      return {
        type: null,
        make: "", model: "", year: "", mileage: "", condition: "",
        fuelType: "", transmission: "", exteriorColor: "", interiorColor: "",
        price: "", description: "", features: [], location: "",
        countryCode: country?.code || 'global', contactName: "", contactPhone: "", contactEmail: "",
        images: [], bodyType: "", engineSizeFrom: "", engineSizeTo: "",
        horsePower: "", doors: "", seats: "", drivetrain: "", safetyFeatures: [],
        fuelConsumption: "", emissionClass: "", warrantyMonths: "", previousOwners: "",
        hadAccident: "", nonSmokingVehicle: false, fullServiceHistory: false,
        allowTestDrive: false, acceptsTradeIn: false, priceNegotiable: false,
        upholsteryType: "", paintWorkType: "",
        co2Emissions: "", numberOfGears: "", weight: "",
        coolingType: "", starterType: "", licenseClass: "", cylinders: "",
        ...draft,
      };
    }
    return {
    type: null,
    make: "",
    model: "",
    year: "",
    mileage: "",
    condition: "",
    fuelType: "",
    transmission: "",
    exteriorColor: "",
    interiorColor: "",
    price: "",
    description: "",
    features: [],
    location: "",
    countryCode: country?.code || 'global', // Automatically set to current country
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    images: [],
    bodyType: "",
    engineSizeFrom: "",
    engineSizeTo: "",
    horsePower: "",
    doors: "",
    seats: "",
    drivetrain: "",
    safetyFeatures: [],
    fuelConsumption: "",
    emissionClass: "",
    warrantyMonths: "",
    previousOwners: "",
    hadAccident: "",
    nonSmokingVehicle: false,
    fullServiceHistory: false,
    allowTestDrive: false,
    acceptsTradeIn: false,
    priceNegotiable: false,
    upholsteryType: "",
    paintWorkType: "",
    co2Emissions: "",
    numberOfGears: "",
    weight: "",
    coolingType: "",
    starterType: "",
    licenseClass: "",
    cylinders: "",
    };
  });

  // Show "draft restored" banner on mount if a draft was found
  useEffect(() => {
    if (loadDraft()) setDraftRestored(true);
  }, []);

  // Debounced auto-save on every vehicleDetails change (skip images — can't serialize File objects)
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      try {
        const { images: _images, ...saveable } = vehicleDetails;
        localStorage.setItem(SELL_CAR_DRAFT_KEY, JSON.stringify(saveable));
      } catch { /* storage full or blocked */ }
    }, 1500);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [vehicleDetails]);

  const handleVehicleTypeSelect = (type: VehicleType) => {
    setVehicleDetails(prev => ({ ...prev, type, make: '', model: '', bodyType: '' }));
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const steps = [
    { number: 1, title: t('sell.steps.vehicleType'), active: currentStep === 1, completed: currentStep > 1 },
    { number: 2, title: t('sell.steps.basicInfo'), active: currentStep === 2, completed: currentStep > 2 },
    { number: 3, title: t('sell.steps.details'), active: currentStep === 3, completed: currentStep > 3 },
    { number: 4, title: t('sell.steps.photosAndContact'), active: currentStep === 4, completed: currentStep > 4 }
  ];

  const vehicleTypes = [
    {
      id: 'car',
      name: t('sell.vehicleTypes.car.name'),
      icon: Car,
      description: t('sell.vehicleTypes.car.description')
    },
    {
      id: 'truck',
      name: t('sell.vehicleTypes.truck.name'),
      icon: Truck,
      description: t('sell.vehicleTypes.truck.description')
    },
    {
      id: 'motorbike',
      name: t('sell.vehicleTypes.motorbike.name'),
      icon: Bike,
      description: t('sell.vehicleTypes.motorbike.description')
    }
  ];

  const isMotorbike = vehicleDetails.type === 'motorbike';
  const isTruck = vehicleDetails.type === 'truck';
  const carMakes = isMotorbike ? MOTORCYCLE_MAKES_SORTED : isTruck ? TRUCK_MAKES_SORTED : CAR_MAKES_SORTED;
  const popularMakes = isMotorbike ? POPULAR_MOTORCYCLE_MAKES : isTruck ? POPULAR_TRUCK_MAKES : POPULAR_MAKE_NAMES;
  const carModels = vehicleDetails.make
    ? (isMotorbike ? getMotorcycleModelsForMake(vehicleDetails.make) : isTruck ? getTruckModelsForMake(vehicleDetails.make) : getModelsForMake(vehicleDetails.make))
    : [];
  const fuelTypes = [t('sell.fuelTypes.gasoline'), t('sell.fuelTypes.electric'), t('sell.fuelTypes.hybrid'), t('sell.fuelTypes.diesel')];
  const transmissions = [t('sell.transmissions.automatic'), t('sell.transmissions.semiAutomatic'), t('sell.transmissions.manual')];
  const conditions = [t('sell.conditions.new'), t('sell.conditions.excellent'), t('sell.conditions.good'), t('sell.conditions.damaged')];

  const colorOptions = [
    { value: 'Black', label: t('sell.colors.black') },
    { value: 'White', label: t('sell.colors.white') },
    { value: 'Silver', label: t('sell.colors.silver') },
    { value: 'Gray', label: t('sell.colors.gray') },
    { value: 'Red', label: t('sell.colors.red') },
    { value: 'Blue', label: t('sell.colors.blue') },
    { value: 'Green', label: t('sell.colors.green') },
    { value: 'Brown', label: t('sell.colors.brown') },
    { value: 'Gold', label: t('sell.colors.gold') },
    { value: 'Orange', label: t('sell.colors.orange') },
    { value: 'Purple', label: t('sell.colors.purple') },
    { value: 'Yellow', label: t('sell.colors.yellow') },
    { value: 'Beige', label: t('sell.colors.beige') },
  ];

  // Display the body-type dropdown labels in the current language while
  // keeping the stored value in English (so downstream code + DB stay stable).
  const translateBodyTypeLabel = (raw: string): string => {
    const key = raw.toLowerCase().replace(/[\s-]+/g, '');
    const map: Record<string, string> = {
      sedan: t('sell.bodyTypes.sedan'),
      hatchback: t('sell.bodyTypes.hatchback'),
      stationwagon: t('sell.bodyTypes.wagon'),
      suv: t('sell.bodyTypes.suv'),
      coupe: t('sell.bodyTypes.coupe'),
      convertible: t('sell.bodyTypes.convertible'),
      van: t('sell.bodyTypes.van'),
      smallcar: t('sell.bodyTypes.smallCar'),
      compact: t('sell.bodyTypes.compact'),
      sportscar: t('sell.bodyTypes.sportsCar'),
      offroad: t('sell.bodyTypes.offRoad'),
      limousine: t('sell.bodyTypes.limousine'),
      other: t('sell.bodyTypes.other'),
    };
    return map[key] || raw;
  };

  const handleFeatureChange = (feature: string, checked: boolean) => {
    if (checked) {
      setVehicleDetails(prev => ({
        ...prev,
        features: [...prev.features, feature]
      }));
    } else {
      setVehicleDetails(prev => ({
        ...prev,
        features: prev.features.filter(f => f !== feature)
      }));
    }
  };

  const handleSafetyFeatureChange = (feature: string, checked: boolean) => {
    if (checked) {
      setVehicleDetails(prev => ({
        ...prev,
        safetyFeatures: [...prev.safetyFeatures, feature]
      }));
    } else {
      setVehicleDetails(prev => ({
        ...prev,
        safetyFeatures: prev.safetyFeatures.filter(f => f !== feature)
      }));
    }
  };

  const handleImagesChange = (images: any[]) => {
    setVehicleDetails(prev => ({ ...prev, images }));
  };

  // Map frontend form values to backend enum values
  const mapFuelType = (fuel: string): string => {
    const map: Record<string, string> = {
      [t('sell.fuelTypes.gasoline')]: 'GASOLINE',
      [t('sell.fuelTypes.diesel')]: 'DIESEL',
      [t('sell.fuelTypes.electric')]: 'ELECTRIC',
      [t('sell.fuelTypes.hybrid')]: 'HYBRID',
    };
    return map[fuel] || 'GASOLINE';
  };

  const mapTransmission = (trans: string): string => {
    const map: Record<string, string> = {
      [t('sell.transmissions.automatic')]: 'AUTOMATIC',
      [t('sell.transmissions.semiAutomatic')]: 'SEMI_AUTOMATIC',
      [t('sell.transmissions.manual')]: 'MANUAL',
    };
    return map[trans] || 'MANUAL';
  };

  const mapCondition = (cond: string): string => {
    const map: Record<string, string> = {
      [t('sell.conditions.new')]: 'NEW',
      [t('sell.conditions.excellent')]: 'CERTIFIED',
      [t('sell.conditions.good')]: 'USED',
      [t('sell.conditions.damaged')]: 'DAMAGED',
    };
    return map[cond] || 'USED';
  };

  const mapVehicleType = (type: VehicleType, bodyType?: string): string => {
    if (bodyType && type === 'car') {
      const bodyTypeMap: Record<string, string> = {
        'sedan': 'SEDAN', 'suv': 'SUV', 'coupe': 'COUPE',
        'convertible': 'CONVERTIBLE', 'station wagon': 'WAGON',
        'hatchback': 'HATCHBACK', 'van': 'VAN',
      };
      if (bodyTypeMap[bodyType.toLowerCase()]) return bodyTypeMap[bodyType.toLowerCase()];
    }
    const map: Record<string, string> = { car: 'CAR', truck: 'TRUCK', motorbike: 'MOTORCYCLE' };
    return map[type || 'car'] || 'CAR';
  };

  const handleCreateListing = async () => {
    setIsSubmitting(true);
    setSubmitError('');
    setUploadProgress('');

    // Validate required fields
    if (!vehicleDetails.make || !vehicleDetails.model) {
      setSubmitError(t('sell.validation.makeModelRequired') || 'Make and model are required');
      setIsSubmitting(false);
      return;
    }
    if (!vehicleDetails.price || parseFloat(vehicleDetails.price) <= 0) {
      setSubmitError(t('sell.validation.priceRequired') || 'Please enter a valid price');
      setIsSubmitting(false);
      return;
    }
    if (!vehicleDetails.mileage || parseInt(vehicleDetails.mileage) < 0) {
      setSubmitError(t('sell.validation.mileageRequired') || 'Please enter a valid mileage');
      setIsSubmitting(false);
      return;
    }
    if (!vehicleDetails.location) {
      setSubmitError(t('sell.validation.locationRequired') || 'Location is required');
      setIsSubmitting(false);
      return;
    }
    // Without this, empty choices were saved as petrol, manual and the current year
    const missing = [
      !vehicleDetails.year && t('sell.fields.year'),
      !vehicleDetails.condition && t('sell.fields.condition'),
      !vehicleDetails.fuelType && t('sell.fields.fuelType'),
      !vehicleDetails.transmission && t('sell.fields.transmission'),
      !vehicleDetails.contactPhone.trim() && t('sell.fields.phoneNumber'),
    ].filter(Boolean);
    if (missing.length > 0) {
      setSubmitError(t('sell.validation.missingFields', { fields: missing.join(', ') }));
      setIsSubmitting(false);
      return;
    }
    if (vehicleDetails.images.length === 0) {
      setSubmitError(t('sell.validation.imageRequired') || 'At least one photo is required');
      setIsSubmitting(false);
      return;
    }

    try {
      const input = {
        make: vehicleDetails.make,
        model: vehicleDetails.model,
        year: parseInt(vehicleDetails.year) || new Date().getFullYear(),
        price: parseFloat(vehicleDetails.price) || 0,
        mileage: parseInt(vehicleDetails.mileage) || 0,
        vehicleType: mapVehicleType(vehicleDetails.type, vehicleDetails.bodyType),
        fuelType: mapFuelType(vehicleDetails.fuelType),
        transmission: mapTransmission(vehicleDetails.transmission),
        condition: mapCondition(vehicleDetails.condition),
        color: vehicleDetails.exteriorColor || undefined,
        interiorColor: vehicleDetails.interiorColor || undefined,
        description: vehicleDetails.description || undefined,
        features: vehicleDetails.features,
        location: vehicleDetails.location,
        city: vehicleDetails.location,
        countryCode: (vehicleDetails.countryCode && vehicleDetails.countryCode !== 'global') ? vehicleDetails.countryCode : undefined,
        contactPhone: vehicleDetails.contactPhone || undefined,
        contactEmail: vehicleDetails.contactEmail || undefined,
        engineSize: vehicleDetails.engineSizeTo ? parseInt(vehicleDetails.engineSizeTo) : (vehicleDetails.engineSizeFrom ? parseInt(vehicleDetails.engineSizeFrom) : undefined),
        horsePower: vehicleDetails.horsePower ? parseInt(vehicleDetails.horsePower) : undefined,
        doors: vehicleDetails.doors ? parseInt(vehicleDetails.doors) : undefined,
        seats: vehicleDetails.seats ? parseInt(vehicleDetails.seats) : undefined,
        drivetrain: vehicleDetails.drivetrain || undefined,
        safetyFeatures: vehicleDetails.safetyFeatures.length > 0 ? vehicleDetails.safetyFeatures : undefined,
        fuelConsumption: vehicleDetails.fuelConsumption ? parseFloat(vehicleDetails.fuelConsumption) : undefined,
        emissionClass: vehicleDetails.emissionClass || undefined,
        warrantyMonths: vehicleDetails.warrantyMonths ? parseInt(vehicleDetails.warrantyMonths) : undefined,
        previousOwners: vehicleDetails.previousOwners ? parseInt(vehicleDetails.previousOwners) : undefined,
        hadAccident: vehicleDetails.hadAccident || undefined,
        nonSmokingVehicle: vehicleDetails.nonSmokingVehicle || undefined,
        fullServiceHistory: vehicleDetails.fullServiceHistory || undefined,
        allowTestDrive: vehicleDetails.allowTestDrive || undefined,
        acceptsTradeIn: vehicleDetails.acceptsTradeIn || undefined,
        priceNegotiable: vehicleDetails.priceNegotiable || undefined,
        upholsteryType: vehicleDetails.upholsteryType || undefined,
        paintWorkType: vehicleDetails.paintWorkType || undefined,
        bodyType: vehicleDetails.bodyType || undefined,
        co2Emissions: vehicleDetails.co2Emissions ? parseInt(vehicleDetails.co2Emissions) : undefined,
        numberOfGears: vehicleDetails.numberOfGears ? parseInt(vehicleDetails.numberOfGears) : undefined,
        weight: vehicleDetails.weight ? parseInt(vehicleDetails.weight) : undefined,
        coolingType: vehicleDetails.coolingType || undefined,
        starterType: vehicleDetails.starterType || undefined,
        licenseClass: vehicleDetails.licenseClass || undefined,
        cylinders: vehicleDetails.cylinders || undefined,
      };

      // Step 1: Create the car listing
      setUploadProgress(t('sell.progress.creatingListing') || 'Creating listing...');
      const car = await apiClient.createCar(input);

      // Step 2: Upload images to Cloudinary and create image records
      console.log('[SellCar] vehicleDetails.images:', vehicleDetails.images.length, vehicleDetails.images);
      const imagesToUpload = vehicleDetails.images.filter(
        (img: any) => img.compressed || img.file
      );
      console.log('[SellCar] imagesToUpload after filter:', imagesToUpload.length);

      const failedImages: number[] = [];
      const imageErrors: string[] = [];
      if (imagesToUpload.length > 0) {
        for (let i = 0; i < imagesToUpload.length; i++) {
          const img = imagesToUpload[i];
          const file = img.compressed || img.file;
          console.log(`[SellCar] Uploading image ${i + 1}:`, file?.name, file?.size, file?.type);

          setUploadProgress(
            `${t('sell.progress.uploadingImage') || 'Uploading image'} ${i + 1}/${imagesToUpload.length}...`
          );

          try {
            const uploadResult = await uploadImage(file);
            console.log(`[SellCar] Cloudinary upload success:`, uploadResult.url);
            await apiClient.createCarImage({
              carId: car.id,
              url: uploadResult.url,
              thumbnailUrl: uploadResult.thumbnailUrl,
              fileName: uploadResult.originalFileName,
              fileSize: uploadResult.fileSize,
              sortOrder: i,
              isPrimary: i === 0,
            });
            console.log(`[SellCar] createCarImage success for image ${i + 1}`);
          } catch (imgError) {
            const errMsg = imgError instanceof Error ? imgError.message : String(imgError);
            console.error(`[SellCar] Image ${i + 1} upload failed:`, errMsg, imgError);
            failedImages.push(i + 1);
            imageErrors.push(`${t('sell.photoFailed', { number: i + 1 })}: ${errMsg}`);
          }
        }
      } else {
        console.warn('[SellCar] No images to upload! vehicleDetails.images:', JSON.stringify(vehicleDetails.images.map((img: any) => ({ hasFile: !!img.file, hasCompressed: !!img.compressed, hasPreview: !!img.preview, id: img.id }))));
      }

      localStorage.removeItem(SELL_CAR_DRAFT_KEY);

      trackEvent('create_listing', {
        vehicle_type: vehicleDetails.type || 'car',
        make: vehicleDetails.make || '',
      });

      if (failedImages.length > 0) {
        setSubmitError(t('sell.photosFailedToUpload', { count: failedImages.length, errors: imageErrors.join('; ') }));
      } else if (vehicleDetails.images.length > 0 && imagesToUpload.length === 0) {
        setSubmitError(t('sell.photosNotProcessed'));
      } else {
        navigate(user?.role === 'DEALER' ? '/dealer-dashboard' : '/private-dashboard');
      }
    } catch (error) {
      setSubmitError(describeServerError(error, t, 'sell.createFailed'));
    } finally {
      setIsSubmitting(false);
      setUploadProgress('');
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <SEO title={t('meta.pages.sellCar')} canonical="/sell" />
      {draftRestored && (
        <div className="bg-blue-50 border-b border-blue-200 px-4 py-2 flex items-center justify-between text-sm text-blue-700">
          <span>{t('sell.draftBanner.restored')}</span>
          <button
            className="underline ml-4"
            onClick={() => {
              localStorage.removeItem(SELL_CAR_DRAFT_KEY);
              window.location.reload();
            }}
          >
            {t('sell.draftBanner.startFresh')}
          </button>
        </div>
      )}
      {/* Header */}
      <div className="bg-white border-b border-zinc-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="rounded-full px-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('common.back')}
            </Button>
            <h1 className="text-xl font-semibold text-foreground">{t('sell.sellYourCar')}</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Preview */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-zinc-100 p-6 sticky top-8">
                <h2 className="text-lg font-semibold text-foreground mb-4">{t('sell.preview.title')}</h2>
                <div className="space-y-3">
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                    {vehicleDetails.images.length > 0 && vehicleDetails.images[0].preview ? (
                      <img 
                        src={vehicleDetails.images[0].preview} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="h-8 w-8 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">
                      {vehicleDetails.make && vehicleDetails.model 
                        ? `${vehicleDetails.year} ${vehicleDetails.make} ${vehicleDetails.model}`
                        : t('sell.preview.yourVehicle')
                      }
                    </h3>
                    <p className="text-sm text-gray-500">{vehicleDetails.mileage ? `${vehicleDetails.mileage} ${t('sell.preview.milesLabel')}` : t('common.mileage')}</p>
                    <p className="text-lg font-bold text-primary">
                      {vehicleDetails.price ? `€${vehicleDetails.price}` : t('sell.preview.priceLabel')}
                    </p>
                    {vehicleDetails.images.length > 0 && (
                      <p className="text-xs text-gray-400 mt-1">
                        {t('sell.preview.photosCount').replace('{count}', vehicleDetails.images.length.toString()).replace('{plural}', vehicleDetails.images.length !== 1 ? 's' : '')}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Progress Steps */}
              <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
                <div className="flex items-center justify-between">
                  {steps.map((step, index) => (
                    <div key={step.number} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step.completed 
                            ? 'bg-primary text-white' 
                            : step.active 
                            ? 'bg-primary text-white' 
                            : 'bg-gray-200 text-gray-500'
                        }`}>
                          {step.completed ? <CheckCircle className="h-4 w-4" /> : step.number}
                        </div>
                        <span className="mt-2 text-xs font-medium text-foreground">{step.title}</span>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-16 h-px mx-4 ${
                          step.completed ? 'bg-primary' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Content */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                {/* Step 1: Vehicle Type */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-semibold text-foreground mb-2">
                        {t('sell.headers.vehicleTypeQuestion')}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {vehicleTypes.map((type) => {
                        const Icon = type.icon;
                        return (
                          <button
                            key={type.id}
                            onClick={() => handleVehicleTypeSelect(type.id as VehicleType)}
                            className={`p-6 rounded-2xl border-2 transition-all duration-200 text-center hover:border-gray-300 ${
                              vehicleDetails.type === type.id
                                ? 'border-primary bg-gray-50'
                                : 'border-gray-200 bg-white'
                            }`}
                          >
                            <Icon className={`h-12 w-12 mx-auto mb-3 ${
                              vehicleDetails.type === type.id ? 'text-primary' : 'text-gray-400'
                            }`} />
                            <h3 className="font-medium text-foreground mb-1">{type.name}</h3>
                            <p className="text-xs text-gray-500">{type.description}</p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-end pt-6">
                      <Button 
                        onClick={handleNextStep} 
                        disabled={!vehicleDetails.type}
                        className="bg-primary hover:bg-primary/90 text-white"
                      >
                        {t('sell.buttons.nextStep')}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Basic Info */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-semibold text-foreground mb-2">{t('sell.headers.basicInformation')}</h2>
                      <p className="text-gray-600">{t('sell.headers.basicInfoDescription').replace('{vehicleType}', vehicleDetails.type ? t(`sell.vehicleTypes.${vehicleDetails.type}.name`).toLowerCase() : t('common.vehicle'))}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.make')} *</label>
                        <Select value={vehicleDetails.make} onValueChange={(value) => setVehicleDetails({...vehicleDetails, make: value, model: ''})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectMake')} />
                          </SelectTrigger>
                          <SelectContent>
                            {carMakes.map((make, idx) => (
                              <React.Fragment key={make}>
                                {idx === popularMakes.length && <SelectSeparator />}
                                <SelectItem value={make}>{make}</SelectItem>
                              </React.Fragment>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.model')} *</label>
                        {carModels.length > 0 ? (
                          <Select value={vehicleDetails.model} onValueChange={(value) => setVehicleDetails({...vehicleDetails, model: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder={t('sell.placeholders.enterModel')} />
                            </SelectTrigger>
                            <SelectContent>
                              {carModels.map((model) => (
                                <SelectItem key={model} value={model}>{model}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <Input
                            placeholder={t('sell.placeholders.enterModel')}
                            value={vehicleDetails.model}
                            onChange={(e) => setVehicleDetails({...vehicleDetails, model: e.target.value})}
                          />
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.year')} *</label>
                        <Select value={vehicleDetails.year} onValueChange={(value) => setVehicleDetails({...vehicleDetails, year: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectYear')} />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 25 }, (_, i) => {
                              const year = new Date().getFullYear() - i;
                              return (
                                <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.mileage')} *</label>
                        <Input
                          type="number"
                          min="0"
                          max="9999999"
                          placeholder={t('sell.placeholders.enterMileage')}
                          value={vehicleDetails.mileage}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, mileage: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.condition')} *</label>
                        <Select value={vehicleDetails.condition} onValueChange={(value) => setVehicleDetails({...vehicleDetails, condition: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectCondition')} />
                          </SelectTrigger>
                          <SelectContent>
                            {conditions.map((condition) => (
                              <SelectItem key={condition} value={condition}>{condition}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.fuelType')} *</label>
                        <Select value={vehicleDetails.fuelType} onValueChange={(value) => setVehicleDetails({...vehicleDetails, fuelType: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectFuelType')} />
                          </SelectTrigger>
                          <SelectContent>
                            {fuelTypes.map((fuel) => (
                              <SelectItem key={fuel} value={fuel}>{fuel}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.bodyType')}</label>
                        <Select value={vehicleDetails.bodyType} onValueChange={(value) => setVehicleDetails({...vehicleDetails, bodyType: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectBodyType')} />
                          </SelectTrigger>
                          <SelectContent>
                            {isMotorbike ? (
                              MOTORCYCLE_BODY_TYPES.map((type) => (
                                <SelectItem key={type} value={type}>{type}</SelectItem>
                              ))
                            ) : isTruck ? (
                              TRUCK_BODY_TYPES.map((type) => (
                                <SelectItem key={type} value={type}>{type}</SelectItem>
                              ))
                            ) : (
                              CAR_BODY_TYPES.map((type) => (
                                <SelectItem key={type} value={type}>{translateBodyTypeLabel(type)}</SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>
                      </div>

                      {!isMotorbike && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.drivetrain')}</label>
                        <Select value={vehicleDetails.drivetrain} onValueChange={(value) => setVehicleDetails({...vehicleDetails, drivetrain: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectDrivetrain')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="FWD">{t('sell.drivetrains.fwd')}</SelectItem>
                            <SelectItem value="RWD">{t('sell.drivetrains.rwd')}</SelectItem>
                            <SelectItem value="AWD">{t('sell.drivetrains.awd')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      )}

                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.engineSize')}</label>
                        <div className="grid grid-cols-2 gap-3">
                          <Select value={vehicleDetails.engineSizeFrom} onValueChange={(value) => setVehicleDetails({...vehicleDetails, engineSizeFrom: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder={t('sell.placeholders.engineSizeFrom')} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="500">0.5L</SelectItem>
                              <SelectItem value="800">0.8L</SelectItem>
                              <SelectItem value="1000">1.0L</SelectItem>
                              <SelectItem value="1200">1.2L</SelectItem>
                              <SelectItem value="1400">1.4L</SelectItem>
                              <SelectItem value="1600">1.6L</SelectItem>
                              <SelectItem value="1800">1.8L</SelectItem>
                              <SelectItem value="2000">2.0L</SelectItem>
                              <SelectItem value="2200">2.2L</SelectItem>
                              <SelectItem value="2500">2.5L</SelectItem>
                              <SelectItem value="2800">2.8L</SelectItem>
                              <SelectItem value="3000">3.0L</SelectItem>
                              <SelectItem value="3500">3.5L</SelectItem>
                              <SelectItem value="4000">4.0L</SelectItem>
                              <SelectItem value="5000">5.0L</SelectItem>
                              <SelectItem value="6000">6.0L</SelectItem>
                            </SelectContent>
                          </Select>
                          <Select value={vehicleDetails.engineSizeTo} onValueChange={(value) => setVehicleDetails({...vehicleDetails, engineSizeTo: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder={t('sell.placeholders.engineSizeTo')} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="500">0.5L</SelectItem>
                              <SelectItem value="800">0.8L</SelectItem>
                              <SelectItem value="1000">1.0L</SelectItem>
                              <SelectItem value="1200">1.2L</SelectItem>
                              <SelectItem value="1400">1.4L</SelectItem>
                              <SelectItem value="1600">1.6L</SelectItem>
                              <SelectItem value="1800">1.8L</SelectItem>
                              <SelectItem value="2000">2.0L</SelectItem>
                              <SelectItem value="2200">2.2L</SelectItem>
                              <SelectItem value="2500">2.5L</SelectItem>
                              <SelectItem value="2800">2.8L</SelectItem>
                              <SelectItem value="3000">3.0L</SelectItem>
                              <SelectItem value="3500">3.5L</SelectItem>
                              <SelectItem value="4000">4.0L</SelectItem>
                              <SelectItem value="5000">5.0L</SelectItem>
                              <SelectItem value="6000">6.0L</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.horsePower')}</label>
                        <Input
                          type="number"
                          placeholder={`${t('common.eg')} 150`}
                          value={vehicleDetails.horsePower}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, horsePower: e.target.value})}
                        />
                      </div>

                      {!isMotorbike && !isTruck && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.doors')}</label>
                        <div className="flex rounded-2xl border border-input overflow-hidden h-11">
                          {[
                            { label: t('common.all'), value: '' },
                            { label: '2/3', value: '2/3' },
                            { label: '4/5', value: '4/5' },
                            { label: '6/7', value: '6/7' },
                          ].map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setVehicleDetails({...vehicleDetails, doors: option.value})}
                              className={`flex-1 text-sm font-medium transition-colors ${
                                vehicleDetails.doors === option.value
                                  ? 'bg-primary text-white'
                                  : 'bg-white text-gray-700 hover:bg-gray-50'
                              } ${option.value !== '' ? 'border-l border-input' : ''}`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      )}

                      {!isMotorbike && !isTruck && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.seats')}</label>
                        <Select value={vehicleDetails.seats} onValueChange={(value) => setVehicleDetails({...vehicleDetails, seats: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectSeats')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="4">4</SelectItem>
                            <SelectItem value="5">5</SelectItem>
                            <SelectItem value="6">6</SelectItem>
                            <SelectItem value="7">7</SelectItem>
                            <SelectItem value="8">8</SelectItem>
                            <SelectItem value="9">9</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      )}

                      {/* Number of gears removed -- transmission type is captured on step 3 instead */}

                      {/* CO2 Emissions — all vehicle types */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.co2Emissions', 'CO₂ Emissions (g/km)')}</label>
                        <Input
                          type="number"
                          placeholder="120"
                          value={vehicleDetails.co2Emissions}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, co2Emissions: e.target.value})}
                        />
                      </div>

                      {/* Weight — all vehicle types */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.weight', 'Weight (kg)')}</label>
                        <Input
                          type="number"
                          placeholder="1450"
                          value={vehicleDetails.weight}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, weight: e.target.value})}
                        />
                      </div>

                      {/* Motorcycle-specific fields */}
                      {isMotorbike && (
                      <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.licenseClass', 'License Class')}</label>
                        <Select value={vehicleDetails.licenseClass} onValueChange={(value) => setVehicleDetails({...vehicleDetails, licenseClass: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectLicenseClass', 'Select license class')} />
                          </SelectTrigger>
                          <SelectContent>
                            {MOTORCYCLE_LICENSE_CLASSES.map((lc) => (
                              <SelectItem key={lc} value={lc}>{lc}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.cylinders', 'Cylinders')}</label>
                        <Select value={vehicleDetails.cylinders} onValueChange={(value) => setVehicleDetails({...vehicleDetails, cylinders: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectCylinders', 'Select cylinders')} />
                          </SelectTrigger>
                          <SelectContent>
                            {MOTORCYCLE_CYLINDER_TYPES.map((c) => (
                              <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.coolingType', 'Cooling Type')}</label>
                        <Select value={vehicleDetails.coolingType} onValueChange={(value) => setVehicleDetails({...vehicleDetails, coolingType: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectCoolingType', 'Select cooling type')} />
                          </SelectTrigger>
                          <SelectContent>
                            {MOTORCYCLE_COOLING_TYPES.map((ct) => (
                              <SelectItem key={ct} value={ct}>{ct}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.starterType', 'Starter Type')}</label>
                        <Select value={vehicleDetails.starterType} onValueChange={(value) => setVehicleDetails({...vehicleDetails, starterType: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectStarterType', 'Select starter type')} />
                          </SelectTrigger>
                          <SelectContent>
                            {MOTORCYCLE_STARTER_TYPES.map((st) => (
                              <SelectItem key={st} value={st}>{st}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      </>
                      )}
                    </div>

                    <div className="flex justify-between pt-6">
                      <Button variant="outline" onClick={handlePrevStep}>
                        {t('sell.buttons.previous')}
                      </Button>
                      <Button onClick={handleNextStep} className="bg-primary hover:bg-primary/90 text-white">
                        {t('sell.buttons.nextStep')}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Details */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-semibold text-foreground mb-2">{t('sell.headers.additionalDetails')}</h2>
                      <p className="text-gray-600">{t('sell.headers.additionalDetailsDescription').replace('{vehicleType}', vehicleDetails.type ? t(`sell.vehicleTypes.${vehicleDetails.type}.name`).toLowerCase() : t('common.vehicle'))}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.transmission')} *</label>
                        <Select value={vehicleDetails.transmission} onValueChange={(value) => setVehicleDetails({...vehicleDetails, transmission: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectTransmission')} />
                          </SelectTrigger>
                          <SelectContent>
                            {transmissions.map((trans) => (
                              <SelectItem key={trans} value={trans}>{trans}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.exteriorColor')}</label>
                        <Select value={vehicleDetails.exteriorColor} onValueChange={(value) => setVehicleDetails({...vehicleDetails, exteriorColor: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.exteriorColorExample')} />
                          </SelectTrigger>
                          <SelectContent>
                            {colorOptions.map((color) => (
                              <SelectItem key={color.value} value={color.value}>{color.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.interiorColor')}</label>
                        <Select value={vehicleDetails.interiorColor} onValueChange={(value) => setVehicleDetails({...vehicleDetails, interiorColor: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.interiorColorExample')} />
                          </SelectTrigger>
                          <SelectContent>
                            {colorOptions.map((color) => (
                              <SelectItem key={color.value} value={color.value}>{color.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <h3 className="text-lg font-medium text-foreground mt-8 mb-4">{t('sell.headers.vehicleHistory')}</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.upholsteryType')}</label>
                        <Select value={vehicleDetails.upholsteryType} onValueChange={(value) => setVehicleDetails({...vehicleDetails, upholsteryType: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectUpholstery')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Fabric">{t('sell.upholsteryTypes.fabric')}</SelectItem>
                            <SelectItem value="Leather">{t('sell.upholsteryTypes.leather')}</SelectItem>
                            <SelectItem value="Leatherette">{t('sell.upholsteryTypes.leatherette')}</SelectItem>
                            <SelectItem value="Alcantara">{t('sell.upholsteryTypes.alcantara')}</SelectItem>
                            <SelectItem value="Vinyl">{t('sell.upholsteryTypes.vinyl')}</SelectItem>
                            <SelectItem value="Combination">{t('sell.upholsteryTypes.combination')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.paintWorkType')}</label>
                        <Select value={vehicleDetails.paintWorkType} onValueChange={(value) => setVehicleDetails({...vehicleDetails, paintWorkType: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectPaintWork')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Solid">{t('sell.paintWorkTypes.solid')}</SelectItem>
                            <SelectItem value="Metallic">{t('sell.paintWorkTypes.metallic')}</SelectItem>
                            <SelectItem value="Pearl">{t('sell.paintWorkTypes.pearl')}</SelectItem>
                            <SelectItem value="Matte">{t('sell.paintWorkTypes.matte')}</SelectItem>
                            <SelectItem value="Two-tone">{t('sell.paintWorkTypes.twoTone')}</SelectItem>
                            <SelectItem value="Custom">{t('sell.paintWorkTypes.custom')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.previousOwners')}</label>
                        <Select value={vehicleDetails.previousOwners} onValueChange={(value) => setVehicleDetails({...vehicleDetails, previousOwners: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectPreviousOwners')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="3">3</SelectItem>
                            <SelectItem value="4">4</SelectItem>
                            <SelectItem value="5">5+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.hadAccident')}</label>
                        <Select value={vehicleDetails.hadAccident} onValueChange={(value) => setVehicleDetails({...vehicleDetails, hadAccident: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectAccidentHistory')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Yes">{t('sell.accidentHistory.yes')}</SelectItem>
                            <SelectItem value="No">{t('sell.accidentHistory.no')}</SelectItem>
                            <SelectItem value="Unknown">{t('sell.accidentHistory.unknown')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.emissionClass')}</label>
                        <Select value={vehicleDetails.emissionClass} onValueChange={(value) => setVehicleDetails({...vehicleDetails, emissionClass: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('sell.placeholders.selectEmissionClass')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Euro 1">{t('sell.emissionClasses.euro1')}</SelectItem>
                            <SelectItem value="Euro 2">{t('sell.emissionClasses.euro2')}</SelectItem>
                            <SelectItem value="Euro 3">{t('sell.emissionClasses.euro3')}</SelectItem>
                            <SelectItem value="Euro 4">{t('sell.emissionClasses.euro4')}</SelectItem>
                            <SelectItem value="Euro 5">{t('sell.emissionClasses.euro5')}</SelectItem>
                            <SelectItem value="Euro 6">{t('sell.emissionClasses.euro6')}</SelectItem>
                            <SelectItem value="Euro 6d">{t('sell.emissionClasses.euro6d')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.fuelConsumption')}</label>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder={`${t('common.eg')} 7.5`}
                          value={vehicleDetails.fuelConsumption}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, fuelConsumption: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.warrantyMonths')}</label>
                        <Input
                          type="number"
                          placeholder={`${t('common.eg')} 12`}
                          value={vehicleDetails.warrantyMonths}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, warrantyMonths: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-6 mt-6">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="fullServiceHistory"
                          checked={vehicleDetails.fullServiceHistory}
                          onCheckedChange={(checked) => setVehicleDetails({...vehicleDetails, fullServiceHistory: checked as boolean})}
                        />
                        <label htmlFor="fullServiceHistory" className="text-sm text-gray-700">
                          {t('sell.fields.fullServiceHistory')}
                        </label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="nonSmokingVehicle"
                          checked={vehicleDetails.nonSmokingVehicle}
                          onCheckedChange={(checked) => setVehicleDetails({...vehicleDetails, nonSmokingVehicle: checked as boolean})}
                        />
                        <label htmlFor="nonSmokingVehicle" className="text-sm text-gray-700">
                          {t('sell.fields.nonSmokingVehicle')}
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.askingPrice')} *</label>
                        <div className="relative">
                          <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            type="number"
                            min="0"
                            max="99999999"
                            className="pl-10"
                            placeholder={t('sell.placeholders.priceExample')}
                            value={vehicleDetails.price}
                            onChange={(e) => setVehicleDetails({...vehicleDetails, price: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">{t('sell.fields.featuresAndOptions')}</label>
                      <div className="space-y-4">
                        {EQUIPMENT_CATEGORIES.map((cat) => {
                          const isSafety = cat.isSafety;
                          const selected = isSafety ? vehicleDetails.safetyFeatures : vehicleDetails.features;
                          const onChange = isSafety ? handleSafetyFeatureChange : handleFeatureChange;
                          return (
                            <details key={cat.key} className="rounded-lg border border-gray-200 bg-white">
                              <summary className="cursor-pointer select-none px-4 py-3 text-sm font-semibold text-foreground hover:bg-gray-50 flex items-center justify-between">
                                <span>{EQUIPMENT_CATEGORY_LABELS[equipLang][cat.key]}</span>
                                <span className="text-xs font-normal text-gray-500">
                                  {cat.items.filter(k => selected.includes(k)).length} / {cat.items.length}
                                </span>
                              </summary>
                              <div className="px-4 pb-4 pt-1 grid grid-cols-2 md:grid-cols-3 gap-3">
                                {cat.items.map((key) => {
                                  const inputId = `equip-${cat.key}-${key}`;
                                  return (
                                    <div key={key} className="flex items-center space-x-2">
                                      <Checkbox
                                        id={inputId}
                                        checked={selected.includes(key)}
                                        onCheckedChange={(checked) => onChange(key, checked as boolean)}
                                      />
                                      <label htmlFor={inputId} className="text-sm text-gray-700 cursor-pointer">
                                        {getEquipmentLabel(key, equipLang)}
                                      </label>
                                    </div>
                                  );
                                })}
                              </div>
                            </details>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.description')}</label>
                      <Textarea
                        placeholder={t('sell.placeholders.descriptionExample')}
                        rows={4}
                        value={vehicleDetails.description}
                        onChange={(e) => setVehicleDetails({...vehicleDetails, description: e.target.value})}
                      />
                    </div>

                    <div className="flex justify-between pt-6">
                      <Button variant="outline" onClick={handlePrevStep}>
                        {t('sell.buttons.previous')}
                      </Button>
                      <Button onClick={handleNextStep} className="bg-primary hover:bg-primary/90 text-white">
                        {t('sell.buttons.nextStep')}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Photos & Contact */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-semibold text-foreground mb-2">{t('sell.headers.photosAndContact')}</h2>
                      <p className="text-gray-600">{t('sell.headers.photosAndContactDescription')}</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">{t('sell.fields.vehiclePhotos')} *</label>
                      <p className="text-sm text-gray-600 mb-4">
                        {t('sell.photos.instruction')}
                      </p>
                      <ImageUpload
                        onImagesChange={handleImagesChange}
                        maxFiles={10}
                        maxSizePerFile={5}
                        acceptedFormats={['image/jpeg', 'image/png', 'image/webp']}
                        className="w-full"
                      />
                      {vehicleDetails.images.length > 0 && (
                        <div className="mt-2 text-sm text-gray-600">
                          {t('sell.photos.selected').replace('{count}', vehicleDetails.images.length.toString()).replace('{plural}', vehicleDetails.images.length !== 1 ? 's' : '')}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.contactName')} *</label>
                        <Input
                          placeholder={t('sell.placeholders.yourFullName')}
                          value={vehicleDetails.contactName}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, contactName: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.phoneNumber')} *</label>
                        <Input
                          placeholder={t('sell.placeholders.phoneExample')}
                          value={vehicleDetails.contactPhone}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, contactPhone: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.emailAddress')} *</label>
                        <Input
                          type="email"
                          placeholder={t('sell.placeholders.emailExample')}
                          value={vehicleDetails.contactEmail}
                          onChange={(e) => setVehicleDetails({...vehicleDetails, contactEmail: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('sell.fields.location')} *</label>
                        <Popover open={locationOpen} onOpenChange={setLocationOpen}>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              role="combobox"
                              aria-expanded={locationOpen}
                              className="w-full justify-between font-normal h-11 rounded-2xl bg-white border-gray-200 text-foreground hover:bg-gray-50"
                            >
                              <span className={vehicleDetails.location ? "text-foreground" : "text-gray-400"}>
                                {locationName(vehicleDetails.location) || t('sell.placeholders.selectLocation')}
                              </span>
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-[--radix-popover-trigger-width] p-0 bg-white border border-gray-200 shadow-lg rounded-2xl overflow-hidden" align="start">
                            <Command className="bg-white">
                              <CommandInput placeholder={t('sell.placeholders.searchLocation')} className="bg-white" />
                              <CommandList className="bg-white max-h-60">
                                <CommandEmpty className="bg-white text-sm text-gray-500 py-3 text-center">{t('sell.noLocationFound')}</CommandEmpty>
                                <CommandGroup className="bg-white">
                                  {locations.map((loc) => (
                                    <CommandItem
                                      key={loc.value}
                                      value={loc.value}
                                      keywords={locationKeywords(loc)}
                                      onSelect={(value) => {
                                        setVehicleDetails({...vehicleDetails, location: value});
                                        setLocationOpen(false);
                                      }}
                                      className="bg-white hover:bg-gray-50 cursor-pointer"
                                    >
                                      <Check className={cn("mr-2 h-4 w-4", vehicleDetails.location === loc.value ? "opacity-100" : "opacity-0")} />
                                      {locationName(loc.value)}
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-foreground mb-4">{t('sell.headers.listingOptions')}</h3>
                      <div className="flex flex-wrap gap-6">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="priceNegotiable"
                            checked={vehicleDetails.priceNegotiable}
                            onCheckedChange={(checked) => setVehicleDetails({...vehicleDetails, priceNegotiable: checked as boolean})}
                          />
                          <label htmlFor="priceNegotiable" className="text-sm text-gray-700">
                            {t('sell.fields.priceNegotiable')}
                          </label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="acceptsTradeIn"
                            checked={vehicleDetails.acceptsTradeIn}
                            onCheckedChange={(checked) => setVehicleDetails({...vehicleDetails, acceptsTradeIn: checked as boolean})}
                          />
                          <label htmlFor="acceptsTradeIn" className="text-sm text-gray-700">
                            {t('sell.fields.acceptsTradeIn')}
                          </label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="allowTestDrive"
                            checked={vehicleDetails.allowTestDrive}
                            onCheckedChange={(checked) => setVehicleDetails({...vehicleDetails, allowTestDrive: checked as boolean})}
                          />
                          <label htmlFor="allowTestDrive" className="text-sm text-gray-700">
                            {t('sell.fields.allowTestDrive')}
                          </label>
                        </div>
                      </div>
                    </div>

                    {submitError && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{submitError}</AlertDescription>
                      </Alert>
                    )}

                    {uploadProgress && (
                      <p className="text-sm text-primary font-medium">{uploadProgress}</p>
                    )}

                    <div className="flex justify-between pt-6">
                      <Button variant="outline" onClick={handlePrevStep} disabled={isSubmitting}>
                        {t('sell.buttons.previous')}
                      </Button>
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={handleCreateListing}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (uploadProgress || t('common.loading') || 'Creating...') : t('sell.buttons.createListing')}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
