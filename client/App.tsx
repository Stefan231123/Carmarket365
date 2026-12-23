import { ScrollToTop } from "@/components/ScrollToTop";
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";
import { Suspense } from "react";
import { lazyWithRetry } from "@/lib/lazy-with-retry";
import { SEO } from "@/components/SEO";
import { HelmetProvider } from "react-helmet-async";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SafeAuthProvider } from "@/contexts/AuthContextSafe";
import { CountryProvider } from "@/contexts/CountryContext";
import { FavoritesProvider } from "@/contexts/FavoritesContext";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { AutoRedirectDialog } from "@/components/RedirectDialog";
import { CookieConsent } from "@/components/CookieConsent";
import { MessengerWidget } from "@/components/MessengerWidget";
import { ActiveListingProvider } from "@/contexts/ActiveListingContext";
import { Analytics } from "@/components/Analytics";
import { useTranslation } from "@/hooks/useTranslation";

// Critical page loaded immediately (homepage)
import Index from "@/pages/Index";

// Lazy load all non-critical pages
const SignIn = lazyWithRetry(() => import("@/pages/SignIn"));
const NotFound = lazyWithRetry(() => import("@/pages/NotFound"));
const BrowseCars = lazyWithRetry(() => import("@/pages/BrowseCars"));
const SellCar = lazyWithRetry(() => import("@/pages/SellCar"));
const ExpressSell = lazyWithRetry(() => import("@/pages/ExpressSell"));
const SavedCars = lazyWithRetry(() => import("@/pages/SavedCars"));
const RegisteredDealers = lazyWithRetry(() => import("@/pages/RegisteredDealers"));
const DealerProfile = lazyWithRetry(() => import("@/pages/DealerProfile"));

const About = lazyWithRetry(() => import("@/pages/About"));
const CarDetail = lazyWithRetry(() => import("@/pages/CarDetail"));
const ContactUs = lazyWithRetry(() => import("@/pages/ContactUs"));
const FAQ = lazyWithRetry(() => import("@/pages/FAQ"));
const AdvancedSearch = lazyWithRetry(() => import("@/pages/AdvancedSearch"));
const DealerSignUp = lazyWithRetry(() => import("@/pages/DealerSignUp"));
const UserSignUp = lazyWithRetry(() => import("@/pages/UserSignUp"));
const DealerDashboard = lazyWithRetry(() => import("@/pages/DealerDashboard"));
const AdminDashboard = lazyWithRetry(() => import("@/pages/AdminDashboard"));
const AdminSEODashboard = lazyWithRetry(() => import("@/pages/AdminSEODashboard"));
const AdminRewatermark = lazyWithRetry(() => import("@/pages/AdminRewatermark"));
const AdminBulkImport = lazyWithRetry(() => import("@/pages/AdminBulkImport"));
const PrivateDashboard = lazyWithRetry(() => import("@/pages/PrivateDashboard"));
const CarReviews = lazyWithRetry(() => import("@/pages/CarReviews"));
const SafetyTips = lazyWithRetry(() => import("@/pages/SafetyTips"));
const DealerSupport = lazyWithRetry(() => import("@/pages/DealerSupport"));
const PrivacyPolicy = lazyWithRetry(() => import("@/pages/PrivacyPolicy"));
const DeleteAccount = lazyWithRetry(() => import("@/pages/DeleteAccount"));
const TermsOfService = lazyWithRetry(() => import("@/pages/TermsOfService"));
const CookiePolicy = lazyWithRetry(() => import("@/pages/CookiePolicy"));
const Imprint = lazyWithRetry(() => import("@/pages/Imprint"));
const Accessibility = lazyWithRetry(() => import("@/pages/Accessibility"));
const DashboardSelector = lazyWithRetry(() => import("@/pages/DashboardSelector"));
const ResetPassword = lazyWithRetry(() => import("@/pages/ResetPassword"));
const EditListing = lazyWithRetry(() => import("@/pages/EditListing"));
const Messages = lazyWithRetry(() => import("@/pages/Messages"));

/** Tab titles for pages that don't set their own through <SEO>. */
const PAGE_TITLES: Record<string, string> = {
  '/signin': 'header.signIn',
  '/signup': 'auth.createAccount',
  '/reset-password': 'auth.resetPassword',
  '/dealer-signup': 'auth.dealerRegistration',
  '/messages': 'header.messages',
  '/private-dashboard': 'header.myAccount',
  '/dealer-dashboard': 'footer.dealerDashboard',
  '/privacy-policy': 'footer.privacyPolicy',
  '/terms-of-service': 'footer.termsOfService',
  '/cookie-policy': 'footer.cookiePolicy',
  '/accessibility': 'footer.accessibility',
};

function AppContent() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSignInClick = () => navigate('/signin');
  const handleHomeClick = () => navigate('/');
  const handleSellClick = () => navigate('/sell');
  const handleSavedClick = () => navigate('/saved');
  const handleExpressSellClick = () => navigate('/express-sell');
  const handleContactUsClick = () => navigate('/contact');
  const handleRegisteredDealersClick = () => navigate('/registered-dealers');
  const handleAdvancedSearchClick = () => navigate('/advanced-search');

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <SEO title={PAGE_TITLES[pathname] && t(PAGE_TITLES[pathname])} />
      <ScrollToTop />
      <Header
        onSignInClick={handleSignInClick}
        onHomeClick={handleHomeClick}
        onSellClick={handleSellClick}
        onSavedClick={handleSavedClick}
        onExpressSellClick={handleExpressSellClick}
      />
      <main className="flex-1">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <LoadingSpinner />
          </div>
        }>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/cars" element={<BrowseCars />} />
            <Route path="/advanced-search" element={<AdvancedSearch />} />
            <Route path="/cars/:id" element={<CarDetail />} />
            <Route path="/sell" element={<ProtectedRoute><SellCar /></ProtectedRoute>} />
            <Route path="/sell-vehicle" element={<Navigate to="/sell" replace />} />
            <Route path="/express-sell" element={<ProtectedRoute><ExpressSell /></ProtectedRoute>} />
            <Route path="/edit-listing/:id" element={<ProtectedRoute><EditListing /></ProtectedRoute>} />
            <Route path="/saved" element={<SavedCars />} />
            <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
            <Route path="/registered-dealers" element={<RegisteredDealers />} />
            <Route path="/dealers" element={<Navigate to="/registered-dealers" replace />} />
            <Route path="/dealer/:id" element={<DealerProfile />} />
            <Route path="/financing" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<UserSignUp />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/dealer-signup" element={<DealerSignUp />} />
            <Route 
              path="/dealer-dashboard" 
              element={
                <ProtectedRoute requiredRole="DEALER">
                  <DealerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin-dashboard" 
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route
              path="/admin/seo"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminSEODashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/rewatermark"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminRewatermark />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/bulk-import"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminBulkImport />
                </ProtectedRoute>
              }
            />
            <Route 
              path="/private-dashboard" 
              element={
                <ProtectedRoute requiredRole="USER">
                  <PrivateDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardSelector />
                </ProtectedRoute>
              } 
            />
            <Route path="/help" element={<Navigate to="/faq" replace />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/feedback" element={<Navigate to="/contact" replace />} />
            <Route path="/disclaimer" element={<Navigate to="/terms-of-service" replace />} />
            <Route path="/insurance" element={<Navigate to="/" replace />} />
            
            {/* New Footer Pages */}
            <Route path="/car-reviews" element={<CarReviews />} />
            <Route path="/safety-tips" element={<SafetyTips />} />
            <Route path="/dealer-support" element={<DealerSupport />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/imprint" element={<Imprint />} />
            <Route path="/accessibility" element={<Accessibility />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer
        onAdvancedSearchClick={handleAdvancedSearchClick}
        onSellClick={handleSellClick}
        onContactUsClick={handleContactUsClick}
        onRegisteredDealersClick={handleRegisteredDealersClick}
      />
      <AutoRedirectDialog />
      <CookieConsent />
      <MessengerWidget />
      <Analytics />
    </div>
  );
}

const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '';

function App() {
  return (
    <HelmetProvider>
      <GoogleReCaptchaProvider
        reCaptchaKey={recaptchaSiteKey}
        scriptProps={{ async: true, defer: true }}
      >
        <BrowserRouter>
          <CountryProvider>
            <SafeAuthProvider>
              <FavoritesProvider>
                <ActiveListingProvider>
                  <ErrorBoundary>
                    <AppContent />
                  </ErrorBoundary>
                </ActiveListingProvider>
              </FavoritesProvider>
            </SafeAuthProvider>
          </CountryProvider>
        </BrowserRouter>
      </GoogleReCaptchaProvider>
    </HelmetProvider>
  );
}

export default App;