import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Zap,
  Check,
} from 'lucide-react';
import { PRODUCTS_CATALOG, Product } from '@/data/products';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { OWNER_CONFIG } from '@/config/ownerConfig';
import { EnquiryModal } from '@/components/modals/EnquiryModal';

export const ProductsSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    { id: 'all', labelEn: 'All Appliances', labelKn: 'ಎಲ್ಲಾ ಉಪಕರಣಗಳು' },
    { id: 'tvs', labelEn: 'Smart TVs', labelKn: 'ಸ್ಮಾರ್ಟ್ ಟಿವಿಗಳು' },
    { id: 'refrigerators', labelEn: 'Refrigerators', labelKn: 'ರೆಫ್ರಿಜರೇಟರ್‌ಗಳು' },
    { id: 'washers', labelEn: 'Washing Machines', labelKn: 'ವಾಷಿಂಗ್ ಮೆಷಿನ್‌ಗಳು' },
    { id: 'acs', labelEn: 'Air Conditioners', labelKn: 'ಏರ್ ಕಂಡಿಷನರ್‌ಗಳು' },
    { id: 'kitchen', labelEn: 'Kitchen Tech', labelKn: 'ಕಿಚನ್ ಉಪಕರಣಗಳು' },
  ];

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS_CATALOG
    : PRODUCTS_CATALOG.filter((p) => p.category === activeCategory);

  const openEnquiry = (product: Product) => {
    setSelectedProductForModal(product);
    setIsModalOpen(true);
  };

  return (
    <section id="products" className="py-16 md:py-24 bg-gradient-to-b from-muted/20 via-background to-background dark:from-muted/10 dark:via-background dark:to-background relative scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <Badge variant="outline" className="border-primary/30 text-primary font-bold">
            {t('categories.badge')}
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {t('categories.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {isKannada
              ? "ಭದ್ರಾವತಿಯ ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂನಲ್ಲಿ ಪ್ರತ್ಯಕ್ಷವಾಗಿ ನೋಡಿ, ಆನ್‌ಲೈನ್ ಸಾಗಾಣಿಕಾ ಹಾನಿಯಿಲ್ಲದೆ ಖರೀದಿಸಿ."
              : "Compare specs, examine build quality, and enjoy exclusive showroom pricing without online transit damages."}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-background hover:bg-muted text-foreground border'
                }`}
              >
                {isKannada ? cat.labelKn : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const waText = encodeURIComponent(
              isKannada
                ? `ನಮಸ್ಕಾರ, ನಾನು ಶಿವ'ಸ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಶೋರೂಂನಲ್ಲಿ ${product.nameKn} (Model: ${product.modelNumber}) ಬೆಲೆ ಮತ್ತು ಲಭ್ಯತೆಯನ್ನು ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ.`
                : `Hello Shiva's Electronics! I am interested in checking current in-store showroom price and availability for: ${product.name} (Model: ${product.modelNumber}).`
            );

            return (
              <Card
                key={product.id}
                className="flex flex-col justify-between border bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden"
              >
                <div>
                  {/* Card Header & Badges */}
                  <div className="p-5 border-b bg-muted/30 flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        {product.brand}
                      </span>
                      <h3 className="font-bold text-base sm:text-lg text-foreground leading-snug mt-0.5">
                        {isKannada ? product.nameKn : product.name}
                      </h3>
                      <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
                        Model: {product.modelNumber}
                      </p>
                    </div>
                    {product.badge && (
                      <Badge variant="gold" className="text-[10px] shrink-0 font-bold">
                        {isKannada ? product.badgeKn : product.badge}
                      </Badge>
                    )}
                  </div>

                  {/* Body: Specs, BEE Rating & Warranty */}
                  <CardContent className="p-5 space-y-4">
                    {/* Energy & Statutory Row */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {product.beeRating && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold">
                          <Zap className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
                          <span>{product.beeRating}-Star BEE</span>
                        </div>
                      )}

                      {product.bisNumber && (
                        <span className="text-[11px] text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded">
                          BIS: {product.bisNumber}
                        </span>
                      )}
                    </div>

                    {/* Features List */}
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {(isKannada ? product.featuresKn : product.features).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Warranty Reassurance */}
                    <div className="flex items-center gap-1.5 text-xs font-medium text-foreground bg-primary/5 p-2 rounded-lg border border-primary/10">
                      <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                      <span>{isKannada ? product.warrantyKn : product.warranty}</span>
                    </div>

                    {/* Local Showroom Advantage Tagline */}
                    <div className="text-[11px] text-muted-foreground italic border-l-2 border-accent pl-2">
                      {isKannada ? product.showroomAdvantageNoteKn : product.showroomAdvantageNote}
                    </div>
                  </CardContent>
                </div>

                {/* Card Footer: Legal Metrology MRP + Conversion CTAs */}
                <div className="p-5 pt-0 border-t bg-muted/10 space-y-3">
                  <div className="flex items-baseline justify-between pt-3">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider block">
                        Maximum Retail Price (MRP)
                      </span>
                      <span className="text-xl font-extrabold text-foreground tracking-tight">
                        ₹{product.mrp.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-muted-foreground block -mt-0.5">
                        (Incl. of all taxes)
                      </span>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-[10px] text-emerald-700 bg-emerald-50 border-emerald-200">
                        Ask In-Store Festival Deal
                      </Badge>
                    </div>
                  </div>

                  {/* Dual Action CTAs (Zepto/Blinkit WhatsApp + DPDP Enquiry) */}
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-1 text-xs font-semibold h-9"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{isKannada ? "ವಾಟ್ಸಾಪ್" : "WhatsApp"}</span>
                      </Button>
                    </a>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEnquiry(product)}
                      className="gap-1 text-xs font-semibold h-9 border-primary/30 text-primary hover:bg-primary/10"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>{isKannada ? "ವಿಚಾರಣೆ" : "Enquire"}</span>
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Showroom Visit Reassurance Footnote */}
        <div className="mt-12 text-center text-xs text-muted-foreground max-w-xl mx-auto">
          <p>
            {isKannada
              ? "*ಎಲ್ಲಾ ಬ್ರ್ಯಾಂಡ್ ಉತ್ಪನ್ನಗಳು ಸೀಲ್ಡ್ ಬಾಕ್ಸ್‌ಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆ. ಭದ್ರಾವತಿಯ ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂನಲ್ಲಿ ಪ್ರತ್ಯಕ್ಷ ಡೆಮೋ ಮತ್ತು ಎಕ್ಸ್‌ಚೇಂಜ್ ಮೌಲ್ಯಮಾಪನ ಲಭ್ಯ."
              : "*All appliances sold in original factory-sealed packaging with official brand invoice. Visit our B.H. Road showroom for live demonstrations and exact trade-in valuations."}
          </p>
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedProduct={selectedProductForModal}
      />
    </section>
  );
};
