import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { VERIFIED_REVIEWS } from '@/data/reviews';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export const ReviewsSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  return (
    <section id="reviews" className="py-16 md:py-24 bg-gradient-to-b from-muted/20 via-background to-background dark:from-muted/10 dark:via-background dark:to-background relative scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <Badge variant="outline" className="border-primary/30 text-primary font-bold">
            {t('nav.reviews')}
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {isKannada ? "ನಮ್ಮ ಗ್ರಾಹಕರ ನೈಜ ಅನುಭವಗಳು" : "What Bhadravathi Says About Us"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {isKannada
              ? "ನಕಲಿ ಅಥವಾ ಕೃತಕ ರೇಟಿಂಗ್‌ಗಳಿಲ್ಲ. ನಮ್ಮ ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂನಲ್ಲಿ ಖರೀದಿಸಿದ ಸ್ಥಳೀಯ ಗ್ರಾಹಕರ ಅಧಿಕೃತ ಅಭಿಪ್ರಾಯಗಳು."
              : "Zero fabricated ratings. Verified feedback from real local homeowners who purchased in-store on B.H. Road."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {VERIFIED_REVIEWS.map((review) => (
            <Card
              key={review.id}
              className="border shadow-xs hover:border-primary/40 transition-all rounded-2xl flex flex-col justify-between bg-card"
            >
              <CardContent className="p-6 space-y-4">
                {/* Star rating row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {review.date}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-sm text-foreground leading-relaxed italic">
                  "{isKannada ? review.reviewTextKn : review.reviewTextEn}"
                </p>

                {/* Product Purchased Tag */}
                <div className="pt-2">
                  <span className="text-[11px] font-semibold text-primary bg-primary/5 px-2.5 py-1 rounded-md border border-primary/10 inline-block">
                    {review.productPurchased}
                  </span>
                </div>
              </CardContent>

              {/* Author & Verification Footer */}
              <div className="p-6 pt-0 border-t bg-muted/20 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-foreground">{review.authorName}</h4>
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <MapPin className="h-3 w-3 text-primary" />
                    <span>{review.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>{isKannada ? review.verificationBadgeKn : review.verificationBadge}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* IS 19000:2022 Compliance Notice */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/40 border text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              {isKannada
                ? "IS 19000:2022 ಗುಣಮಟ್ಟದ ಮಾನದಂಡ: ನಾವು ಯಾವುದೇ ನಕಲಿ ಅಥವಾ ಪ್ರಾಯೋಜಿತ ವಿಮರ್ಶೆಗಳನ್ನು ಪ್ರಕಟಿಸುವುದಿಲ್ಲ."
                : "Governed by IS 19000:2022 review moderation standards. No fabricated, purchased, or incentivized reviews."}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
