import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Wrench, Phone, CheckCircle2, AlertCircle, Send, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { OWNER_CONFIG } from '@/config/ownerConfig';

export const ServiceRequestSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [applianceCategory, setApplianceCategory] = useState('tv');
  const [area, setArea] = useState('');
  const [preferredWindow, setPreferredWindow] = useState('morning');
  const [issueDescription, setIssueDescription] = useState('');
  const [consentService, setConsentService] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    if (!fullName.trim() || fullName.length < 2) {
      setErrorMsg(isKannada ? "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ." : "Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg(isKannada ? "ದಯವಿಟ್ಟು 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ." : "Please enter a valid 10-digit phone number.");
      return;
    }
    if (!consentService) {
      setErrorMsg(isKannada ? "ಸರ್ವೀಸ್ ಮುಂದುವರಿಸಲು ಒಪ್ಪಿಗೆ ನೀಡುವುದು ಅಗತ್ಯವಿದೆ." : "You must consent to service coordination.");
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const serviceCategories = [
    { id: 'tv', nameEn: 'Smart TV Wall Mounting & Setup', nameKn: 'ಸ್ಮಾರ್ಟ್ ಟಿವಿ ವಾಲ್‌ಮೌಂಟ್ & ಸೆಟಪ್' },
    { id: 'ac', nameEn: 'Inverter AC Servicing & Installation', nameKn: 'ಇನ್‌ವರ್ಟರ್ ಎಸಿ ಸರ್ವೀಸಿಂಗ್ & ಇನ್‌ಸ್ಟಾಲೇಶನ್' },
    { id: 'fridge', nameEn: 'Refrigerator Cooling & Gasket Check', nameKn: 'ರೆಫ್ರಿಜರೇಟರ್ ಕೂಲಿಂಗ್ & ಗ್ಯಾಸ್ಕೆಟ್ ತಪಾಸಣೆ' },
    { id: 'washer', nameEn: 'Washing Machine Plumbing & Drain Setup', nameKn: 'ವಾಷಿಂಗ್ ಮೆಷಿನ್ ಪ್ಲಂಬಿಂಗ್ & ಸೆಟಪ್' },
    { id: 'other', nameEn: 'Other Appliance Service', nameKn: 'ಇತರ ಗೃಹೋಪಯೋಗಿ ವಸ್ತುಗಳ ರಿಪೇರಿ' },
  ];

  return (
    <section id="service" className="py-16 md:py-24 bg-gradient-to-b from-background via-emerald-500/[0.02] to-background dark:via-emerald-500/[0.03] relative scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Local Service Assurance & Numbers */}
          <div className="space-y-6">
            <Badge variant="outline" className="border-primary/30 text-primary font-bold">
              {t('nav.service')}
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {isKannada
                ? "ಭದ್ರಾವತಿಯಲ್ಲಿ ವಿಶ್ವಾಸಾರ್ಹ ಮಾರಾಟೋತ್ತರ ಸರ್ವೀಸ್ ಬೆಂಬಲ"
                : "Dedicated After-Sales Service & Installation Care"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {isKannada
                ? "ಟಿವಿ ವಾಲ್‌ಮೌಂಟ್, ಎಸಿ ಸರ್ವೀಸಿಂಗ್ ಅಥವಾ ವಾಷಿಂಗ್ ಮೆಷಿನ್ ಇನ್‌ಸ್ಟಾಲೇಶನ್ ಅಗತ್ಯವಿದೆಯೇ? ನಮ್ಮ ಸ್ಥಳೀಯ ಶೋರೂಂ ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೇ ಅಧಿಕೃತ ತಂತ್ರಜ್ಞರ ಸೇವೆಯನ್ನು ಸಂಯೋಜಿಸುತ್ತದೆ."
                : "Need professional TV wall-mounting, split AC servicing, or appliance inspection in Bhadravathi? Our local team coordinates directly with authorized brand technicians to ensure genuine parts and certified installation."}
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl border bg-card shadow-xs">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Wrench className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    {isKannada ? "ಅಧಿಕೃತ ಕಂಪನಿ ತಂತ್ರಜ್ಞರು" : "Brand-Certified Technicians"}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {isKannada
                      ? "ಸ್ಥಳೀಯ ತಂತ್ರಜ್ಞರಲ್ಲ, ಅಧಿಕೃತ ಕಂಪನಿ ತರಬೇತಿ ಪಡೆದ ಪರಿಣತರಿಂದ ಮಾತ್ರ ಸೇವೆ."
                      : "Direct coordination with authorized brand service networks for Sony, LG, Samsung, Daikin, and Voltas."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl border bg-card shadow-xs">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    {isKannada ? "24 ರಿಂದ 48 ಗಂಟೆಗಳಲ್ಲಿ ತ್ವರಿತ ಸೇವೆ" : "Rapid 24-48 Hour Turnaround"}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {isKannada
                      ? "ಭದ್ರಾವತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ನಿಗದಿತ ಸಮಯದ ಭೇಟಿ."
                      : "Fast local response across Bhadravathi town, VISL colony, and nearby areas."}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Calling Hotline */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider">
                {isKannada ? "ನೇರ ತುರ್ತು ಸರ್ವೀಸ್ ಹೆಲ್ಪ್‌ಲೈನ್" : "Direct Showroom Service Hotline"}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
                  className="flex items-center gap-1.5 text-sm font-bold text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{OWNER_CONFIG.contact.primaryPhone}</span>
                </a>
                <span>|</span>
                <a
                  href={`tel:${OWNER_CONFIG.contact.secondaryPhone}`}
                  className="flex items-center gap-1.5 text-sm font-bold text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{OWNER_CONFIG.contact.secondaryPhone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Service Booking Form (DPDP-Protected) */}
          <div>
            <Card className="border shadow-lg rounded-2xl overflow-hidden bg-card">
              <div className="p-6 border-b bg-muted/40">
                <h3 className="text-lg sm:text-xl font-bold text-foreground">
                  {isKannada ? "ಸರ್ವೀಸ್ / ಇನ್‌ಸ್ಟಾಲೇಶನ್ ಬುಕಿಂಗ್" : "Book Service or Installation"}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {isKannada
                    ? "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ. ನಮ್ಮ ಸಿಬ್ಬಂದಿ ತಕ್ಷಣವೇ ಕರೆ ಮಾಡಿ ಸಮಯ ನಿಗದಿಪಡಿಸುತ್ತಾರೆ."
                    : "Fill in your details below. Our showroom coordinator will confirm the visit time."}
                </p>
              </div>

              <CardContent className="p-6">
                {submitted ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground">
                      {isKannada ? "ಬುಕಿಂಗ್ ಯಶಸ್ವಿಯಾಗಿದೆ!" : "Service Request Booked!"}
                    </h4>
                    <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                      {isKannada
                        ? "ನಮ್ಮ ಸರ್ವೀಸ್ ಮ್ಯಾನೇಜರ್ ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ತಂತ್ರಜ್ಞರ ಭೇಟಿಯ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸುತ್ತಾರೆ."
                        : "Our service manager will call your phone number to coordinate the technician visit."}
                    </p>
                    <div className="pt-2">
                      <Button onClick={() => setSubmitted(false)} variant="outline">
                        {isKannada ? "ಇನ್ನೊಂದು ವಿನಂತಿ ಸಲ್ಲಿಸಿ" : "Submit Another Request"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {errorMsg && (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          {isKannada ? "ನಿಮ್ಮ ಹೆಸರು *" : "Your Name *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={isKannada ? "ಮಂಜುನಾಥ್" : "Manjunath"}
                          className="w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          {isKannada ? "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *" : "Mobile Number *"}
                        </label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          placeholder="90357 15455"
                          className="w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          {isKannada ? "ಉಪಕರಣದ ವಿಧ" : "Appliance Category"}
                        </label>
                        <select
                          value={applianceCategory}
                          onChange={(e) => setApplianceCategory(e.target.value)}
                          className="w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                        >
                          {serviceCategories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {isKannada ? cat.nameKn : cat.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          {isKannada ? "ಸೂಕ್ತ ಸಮಯ" : "Preferred Time Window"}
                        </label>
                        <select
                          value={preferredWindow}
                          onChange={(e) => setPreferredWindow(e.target.value)}
                          className="w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                        >
                          <option value="morning">{isKannada ? "ಬೆಳಗ್ಗೆ (10 AM - 1 PM)" : "Morning (10 AM - 1 PM)"}</option>
                          <option value="afternoon">{isKannada ? "ಮಧ್ಯಾಹ್ನ (1 PM - 4 PM)" : "Afternoon (1 PM - 4 PM)"}</option>
                          <option value="evening">{isKannada ? "ಸಂಜೆ (4 PM - 7 PM)" : "Evening (4 PM - 7 PM)"}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        {isKannada ? "ಭದ್ರಾವತಿಯಲ್ಲಿ ನಿಮ್ಮ ಪ್ರದೇಶ / ಬಡಾವಣೆ" : "Area / Locality in Bhadravathi"}
                      </label>
                      <input
                        type="text"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder={isKannada ? "ಉದಾ: ವಿಐಎಸ್ಎಲ್ ಕಾಲೋನಿ, ಹಳೆನಗರ..." : "e.g. VISL Colony, Old Town..."}
                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        {isKannada ? "ಸಮಸ್ಯೆಯ ವಿವರಣೆ" : "Issue / Installation Description"}
                      </label>
                      <textarea
                        rows={2}
                        value={issueDescription}
                        onChange={(e) => setIssueDescription(e.target.value)}
                        placeholder={isKannada ? "ಹೊಸ ಟಿವಿ ವಾಲ್‌ಮೌಂಟ್ ಅಥವಾ ಎಸಿ ಗ್ಯಾಸ್ ಲೀಕೇಜ್..." : "Need wall-mounting or AC gas refilling..."}
                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                      />
                    </div>

                    <div className="pt-2 border-t">
                      <label className="flex items-start gap-2 text-xs text-foreground cursor-pointer">
                        <input
                          type="checkbox"
                          checked={consentService}
                          onChange={(e) => setConsentService(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <span className="leading-tight">
                          {isKannada
                            ? "ಸರ್ವೀಸ್ ಭೇಟಿಯನ್ನು ನಿಗದಿಪಡಿಸಲು ನನ್ನ ವಿವರಗಳನ್ನು ಬಳಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ."
                            : "I consent to Shiva's Electronics contacting me to schedule this service visit as per the Privacy Notice."}
                        </span>
                      </label>
                    </div>

                    <div className="pt-2">
                      <Button type="submit" size="lg" className="w-full gap-2 font-bold shadow-md">
                        <Send className="h-4 w-4" />
                        <span>{isKannada ? "ಸರ್ವೀಸ್ ವಿನಂತಿ ಸಲ್ಲಿಸಿ" : "Submit Service Booking"}</span>
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
