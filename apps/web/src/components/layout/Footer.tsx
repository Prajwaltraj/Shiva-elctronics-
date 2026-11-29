import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MapPin, Mail, ShieldCheck, Instagram, ExternalLink, Clock, AlertTriangle } from 'lucide-react';
import { OWNER_CONFIG } from '@/config/ownerConfig';
import { LegalDocType } from '@/components/legal/LegalDocumentModal';

interface FooterProps {
  onOpenLegalDoc?: (doc: LegalDocType) => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalDoc, onOpenAdmin }) => {
  const { t, i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  const handleLegalClick = (e: React.MouseEvent, doc: LegalDocType) => {
    e.preventDefault();
    if (onOpenLegalDoc) {
      onOpenLegalDoc(doc);
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-background via-muted/20 to-muted/40 dark:from-background dark:via-card/50 dark:to-card text-foreground pt-14 pb-24 lg:pb-14 transition-colors duration-300">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Showroom Profile & Local Anchor */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-primary tracking-tight">
              {isKannada ? OWNER_CONFIG.shop.kannadaName : OWNER_CONFIG.shop.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isKannada ? OWNER_CONFIG.shop.kannadaTagline : OWNER_CONFIG.shop.tagline}.{" "}
              {isKannada
                ? "ಭದ್ರಾವತಿಯ ಜನತೆಗೆ ಅಸಲಿ ಬ್ರ್ಯಾಂಡ್‌ಗಳು ಮತ್ತು ಅತ್ಯುತ್ತಮ ಮಾರಾಟೋತ್ತರ ಸೇವೆಯನ್ನು ಒದಗಿಸುವ ವಿಶ್ವಾಸಾರ್ಹ ಮಳಿಗೆ."
                : "Your local destination for verified home appliances, in-store live demonstrations, and authentic manufacturer warranty."}
            </p>
            {/* Social channels provided by owner */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={OWNER_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border bg-background hover:bg-muted transition-colors text-pink-700"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href={OWNER_CONFIG.social.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border bg-background hover:bg-muted transition-colors text-emerald-700"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Linktree</span>
              </a>
            </div>
          </div>

          {/* Col 2: Showroom Location & Timings */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t('footer.addressTitle')}
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{OWNER_CONFIG.shop.address.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2 pt-2">
                <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">{OWNER_CONFIG.shop.timings.weekdays}</p>
                  <p className="text-xs">{OWNER_CONFIG.shop.timings.sunday}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Direct Phone & Inquiry Contacts */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {isKannada ? "ಸಂಪರ್ಕ ವಿವರಗಳು" : "Showroom Calling Lines"}
            </h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a
                  href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
                  className="font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {OWNER_CONFIG.contact.primaryPhone} (Primary)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a
                  href={`tel:${OWNER_CONFIG.contact.secondaryPhone}`}
                  className="font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {OWNER_CONFIG.contact.secondaryPhone} (Landline)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href={`mailto:${OWNER_CONFIG.contact.email}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {OWNER_CONFIG.contact.email}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <a
                href="#fraud-advisory"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1.5 rounded-md border border-amber-200 dark:border-amber-800"
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>{t('fraud.title')}</span>
              </a>
            </div>
          </div>

          {/* Col 4: Statutory Compliance & DPDP Disclosures */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t('footer.statutoryTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">GSTIN: </span>
                {/* === OWNER_CONFIG: {{SHOP_GSTIN}} === */}
                <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-[11px]">
                  {OWNER_CONFIG.shop.gstin}
                </code>
              </li>
              <li>
                <span className="font-semibold text-foreground">Grievance Officer: </span>
                {/* === OWNER_CONFIG: {{GRIEVANCE_OFFICER_NAME}} === */}
                <span>{OWNER_CONFIG.grievance.officerName}</span>
              </li>
              <li>
                <span className="font-semibold text-foreground">E-Waste Partner: </span>
                {/* === OWNER_CONFIG: {{E_WASTE_PARTNER_INFO}} === */}
                <span>{OWNER_CONFIG.compliance.eWasteRecyclingPartner}</span>
              </li>
              <li className="pt-2 flex flex-wrap gap-2 text-primary font-medium">
                <button
                  onClick={(e) => handleLegalClick(e, 'privacy')}
                  className="hover:underline text-primary cursor-pointer"
                >
                  {t('footer.privacy')}
                </button>
                <span>•</span>
                <button
                  onClick={(e) => handleLegalClick(e, 'terms')}
                  className="hover:underline text-primary cursor-pointer"
                >
                  {t('footer.terms')}
                </button>
                <span>•</span>
                <button
                  onClick={(e) => handleLegalClick(e, 'seller-info')}
                  className="hover:underline text-primary cursor-pointer"
                >
                  {t('footer.sellerInfo')}
                </button>
                <span>•</span>
                <button
                  onClick={(e) => handleLegalClick(e, 'grievance')}
                  className="hover:underline text-primary cursor-pointer"
                >
                  {t('footer.grievance')}
                </button>
                <span>•</span>
                <button
                  onClick={(e) => handleLegalClick(e, 'e-waste')}
                  className="hover:underline text-primary cursor-pointer"
                >
                  {t('footer.eWaste')}
                </button>
                <span>•</span>
                <button
                  onClick={(e) => handleLegalClick(e, 'accessibility')}
                  className="hover:underline text-primary cursor-pointer"
                >
                  {t('footer.accessibility')}
                </button>
                {onOpenAdmin && (
                  <>
                    <span>•</span>
                    <button
                      onClick={onOpenAdmin}
                      className="hover:underline text-muted-foreground hover:text-primary cursor-pointer"
                    >
                      Owner Portal
                    </button>
                  </>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, DPDP Act 2023 Notice, Zero Dark Patterns Pledge */}
        <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>
              © {new Date().getFullYear()} {OWNER_CONFIG.shop.name}. {t('footer.allRightsReserved')}
            </span>
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>CCPA 2023 Dark-Pattern Free</span>
            <span>•</span>
            <span>WCAG 2.2 AA Accessible</span>
            <span>•</span>
            <span>Hosted in India (AWS ap-south-1)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
