import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, MapPin, ShieldAlert, Sparkles } from 'lucide-react';
import { Dock, DockIcon } from '@/components/magicui/dock';
import { OWNER_CONFIG } from '@/config/ownerConfig';

export const QuickDock: React.FC = () => {
  const { i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 flex justify-center pointer-events-none px-4">
      <div className="pointer-events-auto bg-background/90 dark:bg-card/90 shadow-2xl rounded-full border border-primary/20 backdrop-blur-md px-3 py-1 flex items-center gap-1.5 sm:gap-2">
        <Dock className="m-0 border-0 p-0 h-11 bg-transparent">
          {/* 1. Primary Phone Call */}
          <DockIcon className="bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
            <a
              href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
              title={`Call Showroom: ${OWNER_CONFIG.contact.primaryPhone}`}
              className="flex items-center justify-center size-full"
              aria-label="Call Showroom"
            >
              <Phone className="h-4 w-4" />
            </a>
          </DockIcon>

          {/* 2. Secondary Calling Line */}
          <DockIcon className="bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors hidden sm:flex">
            <a
              href={`tel:${OWNER_CONFIG.contact.secondaryPhone}`}
              title={`Call Landline: ${OWNER_CONFIG.contact.secondaryPhone}`}
              className="flex items-center justify-center size-full"
              aria-label="Call Landline"
            >
              <Phone className="h-4 w-4" />
            </a>
          </DockIcon>

          {/* 3. WhatsApp Direct Inquiry */}
          <DockIcon className="bg-emerald-500/15 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors">
            <a
              href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent(
                isKannada
                  ? OWNER_CONFIG.contact.whatsappPrefillMessageKn
                  : OWNER_CONFIG.contact.whatsappPrefillMessageEn
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Chat on WhatsApp"
              className="flex items-center justify-center size-full"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </DockIcon>

          {/* 4. Google Maps Directions */}
          <DockIcon className="bg-blue-500/15 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
            <a
              href={OWNER_CONFIG.social.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Get Showroom Directions on Google Maps"
              className="flex items-center justify-center size-full"
              aria-label="Showroom Directions"
            >
              <MapPin className="h-4 w-4" />
            </a>
          </DockIcon>

          {/* 5. Beware-of-Fraud Advisory */}
          <DockIcon className="bg-amber-500/15 text-amber-600 hover:bg-amber-600 hover:text-white transition-colors">
            <a
              href="#fraud-advisory"
              title="Beware of Fraud & Scam Protection"
              className="flex items-center justify-center size-full"
              aria-label="Fraud Advisory"
            >
              <ShieldAlert className="h-4 w-4" />
            </a>
          </DockIcon>
        </Dock>

        {/* Quick in-store text badge */}
        <a
          href="#offers"
          className="hidden md:flex items-center gap-1 text-xs font-bold bg-primary text-white px-3 py-1.5 rounded-full hover:bg-primary/90 transition-colors shadow-sm ml-1"
        >
          <Sparkles className="h-3 w-3 text-accent-gold" />
          <span>{isKannada ? "ಆಫರ್‌ಗಳು" : "Showroom Deals"}</span>
        </a>
      </div>
    </div>
  );
};
