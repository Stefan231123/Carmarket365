import { useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Trash2, AlertTriangle, CheckCircle, Loader2, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import { SEO } from "@/components/SEO";
import { useSafeAuth } from "@/contexts/AuthContextSafe";
import { apiClient } from "@shared/api-client";

export default function DeleteAccount() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const { user, isAuthenticated, logout } = useSafeAuth();
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [error, setError] = useState("");

  // Logged-in user: delete account directly via API
  const handleDeleteLoggedIn = async () => {
    if (!window.confirm(t('deleteAccount.confirmFirst'))) return;
    if (!window.confirm(t('deleteAccount.confirmFinal'))) return;

    setDeleting(true);
    setError("");
    try {
      await apiClient.deleteMyAccount();
      setDeleted(true);
      await logout();
    } catch {
      setError(t('deleteAccount.deleteFailed'));
      setDeleting(false);
    }
  };

  // Not logged in: send the request to info@ through the contact form service
  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSending(true);
    setRequestError("");
    try {
      const captchaToken = executeRecaptcha ? await executeRecaptcha('contact') : undefined;
      await apiClient.sendContactMessage({
        name: email,
        email,
        subject: 'Account deletion request',
        inquiryType: 'account-deletion',
        message: `Please delete the CarMarket365 account registered to ${email} and all associated data.${reason ? `\n\nReason: ${reason}` : ''}`,
      }, captchaToken);
      setSubmitted(true);
    } catch {
      setRequestError(t('deleteAccount.requestFailed'));
    } finally {
      setSending(false);
    }
  };

  const contactEmail = (
    <a href="mailto:info@carmarket365.com?subject=Account%20deletion%20request" className="text-primary hover:underline font-medium">
      info@carmarket365.com
    </a>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <SEO title={t('deleteAccount.title')} canonical="/delete-account" />

      {/* Header */}
      <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-6">
            <Button variant="ghost" onClick={() => navigate('/')} className="bg-white/10 text-muted-foreground hover:bg-white/20 rounded-full px-6 py-2">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('deleteAccount.backToHome')}
            </Button>
          </div>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('deleteAccount.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('deleteAccount.subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">

          {/* What gets deleted */}
          <Card className="mb-8 border-orange-200 bg-orange-50 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-orange-900">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
                {t('deleteAccount.whatDeleted.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-orange-800 space-y-2">
                <li>&#8226; {t('deleteAccount.whatDeleted.profile')}</li>
                <li>&#8226; {t('deleteAccount.whatDeleted.listings')}</li>
                <li>&#8226; {t('deleteAccount.whatDeleted.favorites')}</li>
                <li>&#8226; {t('deleteAccount.whatDeleted.messages')}</li>
                <li>&#8226; {t('deleteAccount.whatDeleted.location')}</li>
                <li>&#8226; {t('deleteAccount.whatDeleted.sessions')}</li>
              </ul>
              <p className="text-sm text-orange-700 mt-4 font-medium">
                {t('deleteAccount.whatDeleted.permanent')}
              </p>
            </CardContent>
          </Card>

          {/* Deletion completed */}
          {deleted && (
            <Card className="mb-8 border-green-200 bg-green-50 rounded-2xl">
              <CardContent className="pt-6">
                <div className="text-center py-6">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-green-900 mb-2">{t('deleteAccount.deletedTitle')}</h3>
                  <p className="text-sm text-green-700 mb-6">
                    {t('deleteAccount.deletedText')}
                  </p>
                  <Button onClick={() => navigate('/')} className="rounded-full">
                    {t('deleteAccount.returnHome')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Logged-in user: direct delete */}
          {!deleted && isAuthenticated && user && (
            <Card className="mb-8 border-2 border-red-300 bg-red-50/50 rounded-2xl shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-red-900">
                  <Trash2 className="h-6 w-6 text-red-600" />
                  {t('deleteAccount.deleteYourAccount')}
                </CardTitle>
                <CardDescription className="text-base">
                  {t('deleteAccount.loggedInAs')} <strong className="text-foreground">{user.email}</strong>. {t('deleteAccount.loggedInText')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
                    {error} {contactEmail}
                  </div>
                )}
                <Button
                  variant="destructive"
                  className="w-full rounded-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white shadow-lg"
                  onClick={handleDeleteLoggedIn}
                  disabled={deleting}
                >
                  {deleting ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4 mr-2" />
                  )}
                  {deleting ? t('deleteAccount.deleting') : t('deleteAccount.deleteNow')}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Not logged-in: show login option + request form */}
          {!deleted && !isAuthenticated && (
            <Card className="mb-8 border-zinc-100 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Trash2 className="h-5 w-5 text-red-600" />
                  {t('deleteAccount.deleteYourAccount')}
                </CardTitle>
                <CardDescription>
                  {t('deleteAccount.chooseMethod')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">

                {/* Option 1: Log in first */}
                <div>
                  <h3 className="font-semibold mb-2">{t('deleteAccount.option1.title')}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {t('deleteAccount.option1.text')}
                  </p>
                  <Button onClick={() => navigate('/signin')} variant="outline" className="rounded-full">
                    <LogIn className="h-4 w-4 mr-2" />
                    {t('deleteAccount.option1.button')}
                  </Button>
                </div>

                {/* Option 2: Request form */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-2">{t('deleteAccount.option2.title')}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t('deleteAccount.option2.text')}
                  </p>

                  {submitted ? (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                      <CheckCircle className="h-10 w-10 text-green-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-green-900 mb-2">{t('deleteAccount.option2.sentTitle')}</h3>
                      <p className="text-sm text-green-700">
                        {t('deleteAccount.option2.sentText')} <strong>{email}</strong>
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitRequest} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">{t('deleteAccount.option2.emailLabel')} *</label>
                        <Input
                          type="email"
                          required
                          placeholder={t('deleteAccount.option2.emailPlaceholder')}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">{t('deleteAccount.option2.reasonLabel')}</label>
                        <Textarea
                          placeholder={t('deleteAccount.option2.reasonPlaceholder')}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          className="rounded-xl"
                          rows={3}
                        />
                      </div>
                      {requestError && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
                          {requestError} {contactEmail}
                        </div>
                      )}
                      <Button type="submit" variant="destructive" className="w-full rounded-full h-12" disabled={sending}>
                        {sending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Trash2 className="h-4 w-4 mr-2" />}
                        {t('deleteAccount.option2.submit')}
                      </Button>
                    </form>
                  )}
                </div>

                {/* Option 3: Email directly */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-2">{t('deleteAccount.option3.title')}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t('deleteAccount.option3.text')} {contactEmail}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Data retention info */}
          <Card className="border-zinc-100 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg">{t('deleteAccount.retention.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>&#8226; {t('deleteAccount.retention.immediate')}</li>
                <li>&#8226; {t('deleteAccount.retention.requests')}</li>
                <li>&#8226; {t('deleteAccount.retention.analytics')}</li>
                <li>&#8226; {t('deleteAccount.retention.legal')}</li>
                <li>&#8226; {t('deleteAccount.retention.backups')}</li>
              </ul>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
