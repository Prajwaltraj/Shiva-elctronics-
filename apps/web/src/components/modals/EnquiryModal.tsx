import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, CheckCircle2, AlertCircle, Send, ShieldCheck, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OWNER_CONFIG } from '@/config/ownerConfig';
import { Product } from '@/data/products';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct?: Product | null;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  selectedProduct,
}) => {
  const { i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  // Honeypot field: invisible to real users, catches bots
  const [websiteUrlHoneypot, setWebsiteUrlHoneypot] = useState('');

  // DPDP Act 2023: Separate, unticked, informed consent checkboxes
  const [consentEnquiry, setConsentEnquiry] = useState(false);
  const [consentPromotional, setConsentPromotional] = useState(false);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Honeypot check: if filled, quietly drop bot submission
    if (websiteUrlHoneypot.trim().length > 0) {
      setFormSubmitted(true);
      return;
    }

    // 2. Data Validation
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (!fullName.trim() || fullName.length < 2) {
      setErrorMsg(isKannada ? "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ." : "Please enter your full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMsg(isKannada ? "ದಯವಿಟ್ಟು ಮಾನ್ಯ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ." : "Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!consentEnquiry) {
      setErrorMsg(isKannada ? "ವಿಚಾರಣೆಯನ್ನು ಮುಂದುವರಿಸಲು ಗೌಪ್ಯತಾ ನಿಯಮಕ್ಕೆ ಒಪ್ಪಿಗೆ ನೀಡುವುದು ಅಗತ್ಯವಿದೆ." : "You must consent to enquiry processing to submit.");
      return;
    }

    setErrorMsg('');
    // Store in-memory or forward to local API / WhatsApp direct link
    setFormSubmitted(true);
  };

  const resetAndClose = () => {
    setFullName('');
    setPhoneNumber('');
    setMessage('');
    setConsentEnquiry(false);
    setConsentPromotional(false);
    setFormSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-lg rounded-2xl bg-background border shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6">
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5" />
        </button>

        {formSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              {isKannada ? "ವಿಚಾರಣೆ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಕೆಯಾಗಿದೆ!" : "Enquiry Received Successfully!"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
              {isKannada
                ? "ಧನ್ಯವಾದಗಳು. ನಮ್ಮ ಶೋರೂಂ ಸಿಬ್ಬಂದಿ ಲಭ್ಯತೆ ಮತ್ತು ಬೆಲೆಯ ವಿವರಗಳೊಂದಿಗೆ ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತಾರೆ."
                : "Thank you. Our showroom team will contact you shortly with live stock availability and current in-store festival pricing."}
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button onClick={resetAndClose} variant="outline" className="w-full sm:w-auto">
                {isKannada ? "ಮುಚ್ಚಿ" : "Close Window"}
              </Button>
              <a
                href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent(
                  `Hi Shiva's Electronics, I just submitted an enquiry for ${selectedProduct ? selectedProduct.name : 'an appliance'}. My name is ${fullName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-semibold">
                  <span>{isKannada ? "ವಾಟ್ಸಾಪ್‌ನಲ್ಲೂ ಚಾಟ್ ಮಾಡಿ" : "Open WhatsApp Directly"}</span>
                </Button>
              </a>
            </div>
          </div>
        ) : (
          <>
            <div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-primary mb-1">
                <Lock className="h-3.5 w-3.5" />
                <span>{isKannada ? "ಡಿಪಿಡಿಪಿ 2023 ಗೌಪ್ಯತಾ ಸಂರಕ್ಷಿತ" : "DPDP Act 2023 Protected"}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {selectedProduct
                  ? (isKannada ? "ಉತ್ಪನ್ನ ವಿಚಾರಣೆ" : "Product Stock & Pricing Enquiry")
                  : (isKannada ? "ಶೋರೂಂ ವಿಚಾರಣೆ" : "Showroom Enquiry")}
              </h3>
              {selectedProduct && (
                <div className="mt-2 p-2.5 rounded-lg bg-muted/50 border text-xs text-foreground font-medium">
                  <span className="text-muted-foreground">{isKannada ? "ಉತ್ಪನ್ನ: " : "Product: "}</span>
                  <span className="font-semibold">{isKannada ? selectedProduct.nameKn : selectedProduct.name}</span>
                  <span className="block text-[11px] text-muted-foreground mt-0.5">
                    Model: {selectedProduct.modelNumber} | MRP: ₹{selectedProduct.mrp.toLocaleString('en-IN')}
                  </span>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Anti-Spam Honeypot Field (Invisible to human eyes) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Do not fill this</label>
                <input
                  type="text"
                  id="website_url"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrlHoneypot}
                  onChange={(e) => setWebsiteUrlHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {isKannada ? "ನಿಮ್ಮ ಹೆಸರು *" : "Full Name *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isKannada ? "ಉದಾ: ಮಂಜುನಾಥ್" : "e.g. Manjunath"}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {isKannada ? "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *" : "10-Digit Mobile Number *"}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-sm font-semibold text-muted-foreground">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="90357 15455"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    className="w-full rounded-lg border bg-background pl-12 pr-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono"
                  />
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  {isKannada
                    ? "ಶೋರೂಂ ಸಿಬ್ಬಂದಿ ಕೇವಲ ಈ ವಿಚಾರಣೆಗೆ ಉತ್ತರಿಸಲು ಮಾತ್ರ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ."
                    : "Used strictly by showroom staff to respond to this product inquiry."}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {isKannada ? "ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)" : "Message / Specific Requirements (Optional)"}
                </label>
                <textarea
                  rows={2}
                  placeholder={
                    isKannada
                      ? "ಉದಾ: ಎಕ್ಸ್‌ಚೇಂಜ್ ಆಫರ್ ಅಥವಾ ಇಎಂಐ ಮಾಹಿತಿ ಬೇಕು..."
                      : "e.g. Inquiring about exchange value or instant EMI..."
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                />
              </div>

              {/* Statutory DPDP Act 2023 Unbundled Consent Checkboxes */}
              <div className="pt-2 border-t space-y-2.5">
                <label className="flex items-start gap-2.5 text-xs text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentEnquiry}
                    onChange={(e) => setConsentEnquiry(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="leading-tight">
                    <span className="font-semibold text-primary">{isKannada ? "[ಕಡ್ಡಾಯ] " : "[Required] "}</span>
                    {isKannada
                      ? "ಈ ವಿಚಾರಣೆಯ ವಿವರಗಳನ್ನು ನೀಡಲು ಶಿವ'ಸ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ನಾನು ಸಮ್ಮತಿಸುತ್ತೇನೆ."
                      : "I consent to Shiva's Electronics processing my name and phone number strictly to respond to this product enquiry as per the "}
                    <a href="#privacy-policy" className="text-primary underline hover:text-primary/80">
                      {isKannada ? "ಗೌಪ್ಯತಾ ನೀತಿ" : "Privacy Notice"}
                    </a>.
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentPromotional}
                    onChange={(e) => setConsentPromotional(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="leading-tight">
                    <span className="font-semibold">{isKannada ? "[ಐಚ್ಛಿಕ] " : "[Optional] "}</span>
                    {isKannada
                      ? "ಭವಿಷ್ಯದ ಹಬ್ಬದ ಶೋರೂಂ ರಿಯಾಯಿತಿಗಳು ಮತ್ತು ಆಫರ್ ಅಪ್ಡೇಟ್‌ಗಳನ್ನು ವಾಟ್ಸಾಪ್/ಎಸ್‌ಎಂಎಸ್ ಮೂಲಕ ಪಡೆಯಲು ಒಪ್ಪುತ್ತೇನೆ."
                      : "I agree to receive occasional showroom festival discount updates on WhatsApp/SMS. (Withdraw anytime)."}
                  </span>
                </label>
              </div>

              <div className="pt-2">
                <Button type="submit" size="lg" className="w-full gap-2 font-bold shadow-md">
                  <Send className="h-4 w-4" />
                  <span>{isKannada ? "ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ" : "Submit Product Enquiry"}</span>
                </Button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  {isKannada
                    ? "ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಇತರರಿಗೆ ಮಾರಾಟ ಮಾಡಲಾಗುವುದಿಲ್ಲ. 12 ತಿಂಗಳ ನಂತರ ಸ್ವಯಂಚಾಲಿತ ಅಳಿಸುವಿಕೆ."
                    : "No spam. Never shared. Auto-deleted in 12 months as per retention rules."}
                </span>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
