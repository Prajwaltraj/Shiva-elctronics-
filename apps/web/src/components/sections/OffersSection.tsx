import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sparkles, Calendar, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { SHOWROOM_OFFERS } from '@/data/offers';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { OWNER_CONFIG } from '@/config/ownerConfig';

export const OffersSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);

  const toggleTerms = (id: string) => {
    setExpandedOfferId(expandedOfferId === id ? null : id);
  };

  return (
    <section id="offers" className="py-16 md:py-24 bg-gradient-to-b from-background via-amber-500/[0.03] to-background dark:via-amber-500/[0.04] relative scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-gold/15 text-accent-gold border border-accent-gold/30 text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t('offers.badge')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {t('offers.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {isKannada
              ? "ಯಾವುದೇ ಸುಳ್ಳು ಗಡುವುಗಳಿಲ್ಲದೆ, ಸ್ಪಷ್ಟ ಷರತ್ತುಗಳೊಂದಿಗೆ ಶೋರೂಂನಲ್ಲಿ ನೇರವಾಗಿ ಲಭ್ಯವಿರುವ ಹಬ್ಬದ ಆಫರ್‌ಗಳು."
              : "Genuine in-store festival and seasonal savings with verified start and end dates. No false countdowns, no artificial urgency."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {SHOWROOM_OFFERS.map((offer) => {
            const isExpanded = expandedOfferId === offer.id;
            const waText = encodeURIComponent(
              isKannada
                ? `ನಮಸ್ಕಾರ ಶಿವ'ಸ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ನಾನು ${offer.titleKn} ಬಗ್ಗೆ ವಿವರಗಳನ್ನು ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ.`
                : `Hello Shiva's Electronics! I am interested in claiming the showroom offer: ${offer.titleEn} (${offer.whatsappInquiryKeyword}).`
            );

            return (
              <Card
                key={offer.id}
                className="border shadow-xs hover:border-primary/40 transition-all rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="p-6 bg-gradient-to-r from-primary/5 via-accent/5 to-transparent border-b flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <Badge variant="gold" className="text-[10px] font-bold">
                        {isKannada ? offer.badgeKn : offer.badgeEn}
                      </Badge>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug">
                        {isKannada ? offer.titleKn : offer.titleEn}
                      </h3>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {isKannada ? offer.descriptionKn : offer.descriptionEn}
                    </p>

                    {/* Validity Dates (CCPA 2023 Statutory Compliance) */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground bg-muted/50 p-2.5 rounded-lg border">
                      <Calendar className="h-4 w-4 text-primary shrink-0" />
                      <span>
                        {t('offers.validUntil')}:{' '}
                        <span className="font-mono text-primary font-bold">
                          {offer.endDate}
                        </span>{' '}
                        (From {offer.startDate})
                      </span>
                    </div>

                    {/* Expandable Terms & Conditions */}
                    <div className="pt-2">
                      <button
                        onClick={() => toggleTerms(offer.id)}
                        className="flex items-center justify-between w-full text-xs font-semibold text-muted-foreground hover:text-foreground py-1"
                      >
                        <span>{isKannada ? "ಆಫರ್ ಷರತ್ತುಗಳು (Terms & Conditions)" : "View Terms & Conditions"}</span>
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </button>

                      {isExpanded && (
                        <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg border animate-in fade-in">
                          {(isKannada ? offer.termsKn : offer.termsEn).map((term, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-primary font-bold">•</span>
                              <span>{term}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </CardContent>
                </div>

                <div className="p-6 pt-0 border-t bg-muted/10 flex items-center justify-between gap-3 pt-4">
                  <span className="text-xs text-muted-foreground">
                    {isKannada ? "ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂನಲ್ಲಿ ಪಡೆಯಿರಿ" : "Claim at B.H. Road Counter"}
                  </span>

                  <a
                    href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 font-semibold text-xs">
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{isKannada ? "ಆಫರ್ ವಿಚಾರಿಸಿ" : "Enquire on WhatsApp"}</span>
                    </Button>
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
