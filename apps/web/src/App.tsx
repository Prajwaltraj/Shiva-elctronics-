import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Tv,
  Truck,
  CreditCard,
  Wrench,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Store,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuickDock } from '@/components/layout/QuickDock';
import { ScrollProgress } from '@/components/magicui/scroll-progress';
import { ShimmerButton } from '@/components/magicui/shimmer-button';
import { WordRotate } from '@/components/magicui/word-rotate';
import { Marquee } from '@/components/magicui/marquee';
import { MagicCard } from '@/components/magicui/magic-card';
import { BorderBeam } from '@/components/magicui/border-beam';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { BlurFade } from '@/components/magicui/blur-fade';
import { RetroGrid } from '@/components/magicui/retro-grid';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { OWNER_CONFIG } from '@/config/ownerConfig';

export const App: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  // Verified brand partners with local showroom distribution
  const verifiedBrands = [
    { name: 'Samsung', category: 'TVs & Refrigerators' },
    { name: 'LG', category: 'OLED TVs & Washing Machines' },
    { name: 'Sony', category: 'Bravia 4K TVs & Audio' },
    { name: 'Whirlpool', category: 'Inverter Refrigerators' },
    { name: 'Haier', category: 'Bottom Mounted Refrigerators' },
    { name: 'Godrej', category: 'Home Appliances & Coolers' },
    { name: 'Voltas Beko', category: 'Air Conditioners' },
    { name: 'Daikin', category: 'Inverter Air Conditioners' },
    { name: 'Bajaj', category: 'Fans & Kitchen Tech' },
    { name: 'Philips', category: 'Grooming & Kitchen' },
    { name: 'Prestige', category: 'Induction & Cookware' },
    { name: 'Bosch', category: 'Front-Load Washing Machines' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative selection:bg-primary/20 selection:text-primary">
      {/* Top Scroll Depth Indicator */}
      <ScrollProgress />

      {/* Main Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* =========================================================================
            SECTION 1: HERO (Magic UI RetroGrid + WordRotate + ShimmerButton)
            ========================================================================= */}
        <section id="home" className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b">
          {/* Subtle Ambient Background Grid (Lazy/Low-Power Safe) */}
          <RetroGrid className="opacity-40" />

          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              {/* Trust Pill / Badge */}
              <BlurFade delay={0.05}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs sm:text-sm font-semibold mb-2">
                  <Sparkles className="h-4 w-4 text-accent-gold" />
                  <span>{t('hero.badge')}</span>
                </div>
              </BlurFade>

              {/* Dynamic Rotating Headline */}
              <BlurFade delay={0.1}>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                  <span>{t('hero.titlePrefix')} </span>
                  <span className="text-primary inline-block">
                    <WordRotate
                      words={
                        isKannada
                          ? ["ಸ್ಮಾರ್ಟ್ 4K ಟಿವಿಗಳು", "ಇನ್‌ವರ್ಟರ್ ಫ್ರಿಡ್ಜ್‌ಗಳು", "ವಾಷಿಂಗ್ ಮೆಷಿನ್‌ಗಳು", "5-ಸ್ಟಾರ್ ಎಸಿಗಳು", "ಅಡುಗೆಮನೆ ಉಪಕರಣಗಳು"]
                          : ["Smart 4K TVs", "Inverter Refrigerators", "Front-Load Washers", "5-Star Inverter ACs", "Modern Kitchen Tech"]
                      }
                      duration={2600}
                      className="font-extrabold"
                    />
                  </span>
                </h1>
              </BlurFade>

              {/* Subtitle / Value Proposition */}
              <BlurFade delay={0.15}>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  {t('hero.subtitle')}
                </p>
              </BlurFade>

              {/* Primary Actions: Visit Showroom + WhatsApp Enquiry + Direct Calling */}
              <BlurFade delay={0.2}>
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-4">
                  {/* Primary Magic UI Shimmer Button */}
                  <a href="#contact">
                    <ShimmerButton
                      shimmerColor="#f59e0b"
                      className="text-white font-semibold shadow-lg text-sm sm:text-base gap-2 px-6 py-3"
                    >
                      <Store className="h-4 w-4" />
                      <span>{t('hero.ctaVisit')}</span>
                    </ShimmerButton>
                  </a>

                  {/* Secondary WhatsApp Action (Zepto/Blinkit Instant Speed) */}
                  <a
                    href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent(
                      isKannada
                        ? OWNER_CONFIG.contact.whatsappPrefillMessageKn
                        : OWNER_CONFIG.contact.whatsappPrefillMessageEn
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="gap-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-sm sm:text-base font-semibold h-[48px] px-6 rounded-full"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600" />
                      <span>{t('hero.ctaEnquire')}</span>
                    </Button>
                  </a>

                  {/* Direct Phone Call Button */}
                  <a href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}>
                    <Button
                      variant="ghost"
                      size="lg"
                      className="gap-2 text-foreground font-semibold h-[48px] px-4 rounded-full hover:bg-muted"
                    >
                      <Phone className="h-4 w-4 text-primary" />
                      <span>{OWNER_CONFIG.contact.primaryPhone}</span>
                    </Button>
                  </a>
                </div>
              </BlurFade>

              {/* Local Reassurance Anchors */}
              <BlurFade delay={0.25}>
                <div className="pt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>{isKannada ? "ಅಧಿಕೃತ ಕಂಪನಿ ಸೀಲ್ಡ್ ಬಾಕ್ಸ್" : "100% Brand Sealed Pack"}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>{isKannada ? "ಭದ್ರಾವತಿ ಉಚಿತ ವಿತರಣೆ" : "Free Local Doorstep Delivery"}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>{isKannada ? "ಸ್ಥಳದಲ್ಲೇ ಇಎಂಐ ಅನುಮೋದನೆ" : "Spot 0% EMI Approval"}</span>
                  </div>
                </div>
              </BlurFade>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 2: BRANDS TICKER (Magic UI Marquee)
            ========================================================================= */}
        <section className="py-8 bg-muted/40 border-b overflow-hidden">
          <div className="container mx-auto px-4 mb-4 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {isKannada ? "ಅಧಿಕೃತ ಬ್ರ್ಯಾಂಡ್‌ಗಳ ಸಹಭಾಗಿತ್ವ" : "Authorized Retailer For Leading Electronics Brands"}
            </p>
          </div>
          <Marquee pauseOnHover className="[--duration:35s]">
            {verifiedBrands.map((brand) => (
              <div
                key={brand.name}
                className="flex items-center gap-2.5 px-6 py-2.5 mx-2 rounded-xl bg-background border shadow-xs hover:border-primary/50 transition-colors"
              >
                <span className="font-bold text-base text-foreground tracking-tight">{brand.name}</span>
                <span className="text-[11px] text-muted-foreground border-l pl-2">{brand.category}</span>
              </div>
            ))}
          </Marquee>
        </section>

        {/* =========================================================================
            SECTION 3: TRUST METRICS (Magic UI NumberTicker)
            ========================================================================= */}
        <section id="trust" className="py-14 border-b bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="p-4 rounded-xl bg-card border shadow-xs space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-primary flex items-center justify-center gap-0.5">
                  <NumberTicker value={14} />
                  <span>+</span>
                </p>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {t('trust.yearsInBusinessLabel')}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-card border shadow-xs space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-primary flex items-center justify-center gap-0.5">
                  <NumberTicker value={500} />
                  <span>+</span>
                </p>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {t('trust.verifiedAppliancesLabel')}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-card border shadow-xs space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-primary flex items-center justify-center gap-0.5">
                  <NumberTicker value={10000} />
                  <span>+</span>
                </p>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {t('trust.happyHomesLabel')}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-card border shadow-xs space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-primary flex items-center justify-center gap-0.5">
                  <NumberTicker value={100} />
                  <span>%</span>
                </p>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {t('trust.brandAuthorizedLabel')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: CATEGORIES BENTO GRID (Magic UI MagicCard + BorderBeam)
            ========================================================================= */}
        <section id="products" className="py-16 md:py-24 border-b bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
              <Badge variant="outline" className="border-primary/30 text-primary font-bold">
                {t('categories.badge')}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {t('categories.title')}
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                {t('categories.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Smart TVs (Featured Hero with BorderBeam) */}
              <div className="md:col-span-2">
                <MagicCard className="p-6 sm:p-8 bg-card border border-primary/20">
                  <BorderBeam size={250} duration={12} colorFrom="#c0153b" colorTo="#f59e0b" />
                  <div className="flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="gold" className="text-xs font-bold">POPULAR IN BHADRAVATHI</Badge>
                        <span className="text-xs font-semibold text-muted-foreground">32" - 75" Available</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        {t('categories.tvs')}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {t('categories.tvsDesc')}
                      </p>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t">
                      <div className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">Brands: </span>
                        <span>Sony Bravia, LG OLED, Samsung Crystal 4K, Mi</span>
                      </div>
                      <a
                        href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent(
                          isKannada
                            ? "ನಮಸ್ಕಾರ, ನಾನು ಶೋರೂಂನಲ್ಲಿ ಟಿವಿ ಮಾದರಿಗಳು ಮತ್ತು ಕೊಡುಗೆಗಳನ್ನು ನೋಡಲು ಬಯಸುತ್ತೇನೆ."
                            : "Hi, I would like to enquire about Smart TV models and current in-store showroom pricing."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button size="sm" className="gap-1 font-semibold">
                          <span>{isKannada ? "ಬೆಲೆ ವಿಚಾರಿಸಿ" : "Ask Showroom Price"}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </MagicCard>
              </div>

              {/* Card 2: Refrigerators */}
              <div>
                <MagicCard className="p-6 bg-card">
                  <div className="flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="text-xs">COOLING & FRESHNESS</Badge>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {t('categories.refrigerators')}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t('categories.refrigeratorsDesc')}
                      </p>
                    </div>
                    <div className="pt-4 border-t flex items-center justify-between">
                      <span className="text-xs font-semibold text-emerald-600">Up to 5-Star BEE</span>
                      <a
                        href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent("Enquiring about Refrigerator models at Shiva's Electronics.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </MagicCard>
              </div>

              {/* Card 3: Washing Machines */}
              <div>
                <MagicCard className="p-6 bg-card">
                  <div className="flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="text-xs">FABRIC CARE</Badge>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {t('categories.washers')}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t('categories.washersDesc')}
                      </p>
                    </div>
                    <div className="pt-4 border-t flex items-center justify-between">
                      <span className="text-xs font-semibold text-primary">Free Installation Support</span>
                      <a
                        href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent("Enquiring about Washing Machines at Shiva's Electronics.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </MagicCard>
              </div>

              {/* Card 4: Inverter Air Conditioners */}
              <div>
                <MagicCard className="p-6 bg-card">
                  <div className="flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="text-xs">SUMMER COMFORT</Badge>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {t('categories.acs')}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t('categories.acsDesc')}
                      </p>
                    </div>
                    <div className="pt-4 border-t flex items-center justify-between">
                      <span className="text-xs font-semibold text-emerald-600">100% Copper Condenser</span>
                      <a
                        href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent("Enquiring about Air Conditioners at Shiva's Electronics.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </MagicCard>
              </div>

              {/* Card 5: Kitchen Tech & Purifiers */}
              <div>
                <MagicCard className="p-6 bg-card">
                  <div className="flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="text-xs">KITCHEN APPLIANCES</Badge>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {t('categories.kitchen')}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t('categories.kitchenDesc')}
                      </p>
                    </div>
                    <div className="pt-4 border-t flex items-center justify-between">
                      <span className="text-xs font-semibold text-foreground">Philips, Bajaj, Prestige</span>
                      <a
                        href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent("Enquiring about Kitchen Appliances at Shiva's Electronics.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </MagicCard>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 5: CONSUMER PSYCHOLOGY & TRUST ADVANTAGES (Amazon/Reliance Digital)
            ========================================================================= */}
        <section className="py-16 md:py-24 border-b bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
              <Badge variant="gold" className="text-xs font-bold">
                {isKannada ? "ಶೋರೂಂ ಖರೀದಿಯ ವಿಶೇಷ ಲಾಭಗಳು" : "The Showroom Advantage"}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {isKannada
                  ? "ಆನ್‌ಲೈನ್ ಸಾಗಾಣಿಕಾ ಹಾನಿಯಿಲ್ಲದೆ ನೆಮ್ಮದಿಯಿಂದ ಖರೀದಿಸಿ"
                  : "Why Buying In-Store Beats Online Transit Risks"}
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                {isKannada
                  ? "ಶೋರೂಂನಲ್ಲಿ ಕಣ್ಣೆದುರೇ ಪರೀಕ್ಷಿಸಿ, ಖಚಿತ ಕಂಪನಿ ಸೀಲ್ ಪರಿಶೀಲಿಸಿ, ಸ್ಥಳೀಯ ಭದ್ರಾವತಿ ಭರವಸೆಯೊಂದಿಗೆ ಮನೆಗೆ ತನ್ನಿ."
                  : "Experience genuine sealed products opened and tested before your eyes, backed by real local people."}
              </p>
            </div>

            {/* Trust Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {OWNER_CONFIG.conversionHooks.trustBadges.map((item) => {
                const getIcon = () => {
                  switch (item.icon) {
                    case 'ShieldCheck': return <ShieldCheck className="h-6 w-6 text-primary" />;
                    case 'Tv': return <Tv className="h-6 w-6 text-primary" />;
                    case 'Truck': return <Truck className="h-6 w-6 text-primary" />;
                    case 'CreditCard': return <CreditCard className="h-6 w-6 text-primary" />;
                    case 'Wrench': return <Wrench className="h-6 w-6 text-primary" />;
                    default: return <Sparkles className="h-6 w-6 text-primary" />;
                  }
                };

                return (
                  <Card key={item.id} className="border shadow-xs hover:border-primary/40 transition-all">
                    <CardContent className="p-6 space-y-3">
                      <div className="p-3 rounded-xl bg-primary/10 w-fit">
                        {getIcon()}
                      </div>
                      <h3 className="font-bold text-base text-foreground">
                        {isKannada ? item.titleKn : item.titleEn}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {isKannada ? item.descKn : item.descEn}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Instant Finance Partners strip */}
            <div className="mt-12 p-6 rounded-2xl bg-muted/40 border text-center space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {isKannada ? "ಸುಲಭ 0% ಬಡ್ಡಿ ರಹಿತ ಕಂತುಗಳ ಸೌಲಭ್ಯ (Spot EMI Partners)" : "Instant 0% Easy EMI Finance Partners"}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {OWNER_CONFIG.conversionHooks.financePartners.map((partner) => (
                  <Badge key={partner} variant="outline" className="px-3 py-1 font-semibold text-xs sm:text-sm bg-background">
                    {partner}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 6: BEWARE-OF-FRAUD ADVISORY (Crucial Local Anti-Scam Protection)
            ========================================================================= */}
        <section id="fraud-advisory" className="py-14 bg-amber-50/60 dark:bg-amber-950/20 border-b">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto rounded-2xl border border-amber-300 dark:border-amber-800 bg-card p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-3 text-amber-700 dark:text-amber-400">
                <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-900/40">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <Badge variant="gold" className="text-[10px] mb-1">{t('fraud.badge')}</Badge>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {t('fraud.title')}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {isKannada
                  ? "ಗ್ರಾಹಕರ ಗಮನಕ್ಕೆ: ಶಿವ'ಸ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಹೆಸರಿನಲ್ಲಿ ಯಾವುದೇ ವ್ಯಕ್ತಿ ಅಪರಿಚಿತ ಲಿಂಕ್, ಕ್ಯೂಆರ್ ಕೋಡ್ ಅಥವಾ ಒಟಿಪಿ ಕೇಳಿದರೆ ಹಣ ಕಳುಹಿಸಬೇಡಿ. ನಮ್ಮ ಶೋರೂಂ ಕೌಂಟರ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ಮಾತ್ರ ಪಾವತಿಸಿ."
                  : "Attention Shoppers: Fraudsters often impersonate established local shops sending fake discount QR codes or requesting token advances. Shiva's Electronics NEVER requests advance payments via unknown links."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl border bg-muted/30 space-y-1.5">
                  <h4 className="font-bold text-sm text-foreground">{t('fraud.rule1Title')}</h4>
                  <p className="text-xs text-muted-foreground">{t('fraud.rule1Desc')}</p>
                </div>
                <div className="p-4 rounded-xl border bg-muted/30 space-y-1.5">
                  <h4 className="font-bold text-sm text-foreground">{t('fraud.rule2Title')}</h4>
                  <p className="text-xs text-muted-foreground">{t('fraud.rule2Desc')}</p>
                </div>
                <div className="p-4 rounded-xl border bg-muted/30 space-y-1.5">
                  <h4 className="font-bold text-sm text-foreground">{t('fraud.rule3Title')}</h4>
                  <p className="text-xs text-muted-foreground">
                    {/* === OWNER_CONFIG: {{SHOP_UPI_ID}} === */}
                    <span>Official VPA: </span>
                    <code className="font-mono text-[11px] bg-background px-1 py-0.5 rounded border">
                      {OWNER_CONFIG.securityAndFraud.officialUpiId}
                    </code>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 7: VISIT & CONTACT (Showroom Landmark, Timings, Both Phones)
            ========================================================================= */}
        <section id="contact" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <Badge variant="outline" className="border-primary/30 text-primary font-bold">
                  {isKannada ? "ಶೋರೂಂ ಭೇಟಿ" : "Visit Showroom"}
                </Badge>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  {isKannada
                    ? "ಭದ್ರಾವತಿಯ ಬಿ.ಎಚ್. ರಸ್ತೆಯಲ್ಲಿರುವ ನಮ್ಮ ಶೋರೂಂಗೆ ಬನ್ನಿ"
                    : "Experience The Appliances In Person On B.H. Road"}
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {isKannada
                    ? "ಕಾಂಚನಾ ಹೋಟೆಲ್ ಎದುರು, ರೈಲ್ವೆ ನಿಲ್ದಾಣದ ಹತ್ತಿರ, ವಿಐಎಸ್ಎಲ್ ಏರಿಯಾ. ನಮ್ಮ ಸಿಬ್ಬಂದಿ ನಿಮಗೆ ಸೂಕ್ತ ಉಪಕರಣವನ್ನು ಆಯ್ದುಕೊಳ್ಳಲು ನೆರವಾಗುತ್ತಾರೆ."
                    : "Located opposite Hotel Kanchana, near the Railway Station in the VISL Area. Walk in anytime to test televisions, check refrigerator capacities, and enjoy showroom-exclusive festival schemes."}
                </p>

                {/* Showroom Direct Calling Lines (Both numbers) */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 p-3.5 rounded-xl border bg-card">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">
                        {isKannada ? "ಪ್ರಾಥಮಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ" : "Primary Calling Line"}
                      </p>
                      <a
                        href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
                        className="text-base font-bold text-foreground hover:text-primary transition-colors"
                      >
                        {OWNER_CONFIG.contact.primaryPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-xl border bg-card">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">
                        {isKannada ? "ಲ್ಯಾಂಡ್‌ಲೈನ್ ಸಂಖ್ಯೆ" : "Showroom Landline"}
                      </p>
                      <a
                        href={`tel:${OWNER_CONFIG.contact.secondaryPhone}`}
                        className="text-base font-bold text-foreground hover:text-primary transition-colors"
                      >
                        {OWNER_CONFIG.contact.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Directions Action */}
                <div className="pt-2">
                  <a
                    href={OWNER_CONFIG.social.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="lg" className="w-full sm:w-auto gap-2 font-semibold">
                      <MapPin className="h-4 w-4" />
                      <span>{isKannada ? "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ದಾರಿ ಪಡೆಯಿರಿ" : "Get Google Maps Directions"}</span>
                    </Button>
                  </a>
                </div>
              </div>

              {/* Showroom Card & Address Info */}
              <div className="p-8 rounded-2xl border bg-muted/30 space-y-6">
                <div className="space-y-2">
                  <Badge variant="gold">BHADRAVATHI SHOWROOM</Badge>
                  <h3 className="text-xl font-bold text-foreground">
                    {OWNER_CONFIG.shop.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {OWNER_CONFIG.shop.address.fullAddress}
                  </p>
                </div>

                <div className="border-t pt-4 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    {isKannada ? "ಶೋರೂಂ ತೆರೆಯುವ ಸಮಯ" : "Working Hours"}
                  </h4>
                  <div className="text-sm space-y-1">
                    <p className="font-semibold text-foreground">{OWNER_CONFIG.shop.timings.weekdays}</p>
                    <p className="text-xs text-muted-foreground">{OWNER_CONFIG.shop.timings.sunday}</p>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {isKannada ? "ಸ್ಥಳೀಯ ಹೆಗ್ಗುರುತುಗಳು" : "Prominent Local Landmarks"}
                  </p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Opposite Kanchana Hotel</li>
                    <li>• Near Bhadravathi Railway Station</li>
                    <li>• VISL Area, B.H. Road</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Dock */}
      <QuickDock />

      {/* Footer with DPDP statutory & consumer transparency */}
      <Footer />
    </div>
  );
};
