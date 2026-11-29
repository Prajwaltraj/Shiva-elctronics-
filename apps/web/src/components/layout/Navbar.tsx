import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, MapPin, Menu, X, ShieldAlert, Sparkles, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { OWNER_CONFIG } from '@/config/ownerConfig';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

interface NavbarProps {
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin }) => {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'kn' ? 'en' : 'kn';
    i18n.changeLanguage(nextLang);
  };

  const isKannada = i18n.language === 'kn';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 transition-colors duration-300">
      {/* Top Banner: Local Showroom Announcement & Direct Calling Numbers */}
      <div className="bg-primary px-3 sm:px-4 py-1.5 text-xs text-white relative z-20 shadow-xs">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="font-medium text-[11px] sm:text-xs">
              {isKannada
                ? "ದೀಪಾವಳಿ & ಹಬ್ಬದ ವಿಶೇಷ ಶೋರೂಂ ರಿಯಾಯಿತಿಗಳು ಲೈವ್ | ಬಿ.ಎಚ್. ರಸ್ತೆ, ಭದ್ರಾವತಿ"
                : "Live Showroom Festival Deals | Genuine Brand Warranty | B.H. Road, Bhadravathi"}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-semibold">
            <a
              href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
              className="flex items-center gap-1 hover:text-accent transition-colors"
            >
              <Phone className="h-3 w-3" />
              <span>{OWNER_CONFIG.contact.primaryPhone}</span>
            </a>
            <span className="opacity-60">|</span>
            <a
              href={`tel:${OWNER_CONFIG.contact.secondaryPhone}`}
              className="flex items-center gap-1 hover:text-accent transition-colors"
            >
              <Phone className="h-3 w-3" />
              <span>{OWNER_CONFIG.contact.secondaryPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container mx-auto flex min-h-[3.75rem] sm:min-h-[4rem] py-2 items-center justify-between px-3 sm:px-6 relative z-10 gap-2 sm:gap-4">
        {/* Brand / Logo (Responsive with min-w-0 and truncate so it never causes horizontal overflow) */}
        <a href="#home" className="flex flex-col justify-center min-w-0 shrink group pr-1 sm:pr-2">
          <span className="text-sm sm:text-base md:text-lg xl:text-xl font-extrabold tracking-tight text-primary flex items-center gap-1 sm:gap-1.5 leading-tight truncate">
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-accent-gold shrink-0 transition-transform duration-300 group-hover:scale-110" />
            <span className="truncate">{isKannada ? OWNER_CONFIG.shop.kannadaName : OWNER_CONFIG.shop.name}</span>
          </span>
          <span className="text-[10px] sm:text-xs text-muted-foreground font-medium truncate max-w-[200px] sm:max-w-[280px] xl:max-w-[360px] leading-tight block">
            {isKannada ? OWNER_CONFIG.shop.kannadaTagline : OWNER_CONFIG.shop.tagline}
          </span>
        </a>

        {/* Desktop Nav Links (Clean, concise and visible on desktop screens >= 1150px) */}
        <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-xs 2xl:text-sm font-medium whitespace-nowrap">
          <a href="#products" className="text-foreground/80 hover:text-primary transition-colors">
            {isKannada ? "ಉಪಕರಣಗಳು" : "Products"}
          </a>
          <a href="#offers" className="text-foreground/80 hover:text-primary transition-colors flex items-center gap-1">
            <span>{isKannada ? "ಆಫರ್‌ಗಳು" : "Offers"}</span>
            <Badge variant="gold" className="text-[10px] py-0 px-1.5">LIVE</Badge>
          </a>
          <a href="#trust" className="text-foreground/80 hover:text-primary transition-colors">
            {isKannada ? "ನಮ್ಮ ಬಗ್ಗೆ" : "Why Shiva's"}
          </a>
          <a href="#service" className="text-foreground/80 hover:text-primary transition-colors">
            {isKannada ? "ಸರ್ವೀಸ್" : "Service"}
          </a>
          <a href="#contact" className="text-foreground/80 hover:text-primary transition-colors">
            {isKannada ? "ಸಂಪರ್ಕ" : "Contact"}
          </a>
          <a
            href="#fraud-advisory"
            className="text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 text-xs font-semibold"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>{isKannada ? "ವಂಚನೆ ಎಚ್ಚರಿಕೆ" : "Fraud Alert"}</span>
          </a>
        </nav>

        {/* Action CTAs & Language / Theme Switchers */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Day / Night Theme Toggle */}
          <ThemeToggle />

          {/* Bilingual Switcher (English / ಕನ್ನಡ) */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="font-bold text-[11px] sm:text-xs h-8 px-2 sm:px-2.5 border-primary/30 text-primary hover:bg-primary/10 rounded-full"
            title="Switch Language / ಭಾಷೆ ಬದಲಾಯಿಸಿ"
          >
            {isKannada ? "English" : "ಕನ್ನಡ"}
          </Button>

          {/* Owner Admin Portal Button */}
          {onOpenAdmin && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenAdmin}
              className="text-muted-foreground hover:text-primary h-8 px-1.5 sm:px-2 hidden md:flex items-center gap-1"
              title="Showroom Owner Admin Portal"
              aria-label="Admin Portal"
            >
              <Lock className="h-3.5 w-3.5" />
              <span className="text-xs">Admin</span>
            </Button>
          )}

          {/* WhatsApp Direct Action (visible on 2xl screens to avoid mobile/tablet crowding) */}
          <a
            href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent(
              isKannada
                ? OWNER_CONFIG.contact.whatsappPrefillMessageKn
                : OWNER_CONFIG.contact.whatsappPrefillMessageEn
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden 2xl:inline-flex"
          >
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 h-8 font-medium shadow-xs rounded-full px-3 text-xs">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t('nav.whatsapp')}</span>
            </Button>
          </a>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-1.5 rounded-md hover:bg-muted text-foreground transition-colors shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-border/80 bg-background/95 backdrop-blur-md px-4 py-5 space-y-4 shadow-xl animate-in slide-in-from-top-2">
          {/* Theme & Language Bar for Mobile */}
          <div className="flex items-center justify-between pb-3 border-b border-border/60">
            <span className="text-xs font-semibold text-muted-foreground">Appearance & Language:</span>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLanguage}
                className="font-bold text-xs h-8 px-2.5 rounded-full border-primary/30 text-primary"
              >
                {isKannada ? "English" : "ಕನ್ನಡ"}
              </Button>
            </div>
          </div>

          <nav className="flex flex-col space-y-2.5 font-medium text-sm">
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted transition-colors"
            >
              {t('nav.products')}
            </a>
            <a
              href="#offers"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted transition-colors flex items-center justify-between"
            >
              <span>{t('nav.offers')}</span>
              <Badge variant="gold" className="text-[10px]">LIVE</Badge>
            </a>
            <a
              href="#trust"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted transition-colors"
            >
              {t('nav.about')}
            </a>
            <a
              href="#service"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted transition-colors"
            >
              {t('nav.service')}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted transition-colors"
            >
              {t('nav.contact')}
            </a>
            <a
              href="#fraud-advisory"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 flex items-center gap-2 text-sm font-semibold"
            >
              <ShieldAlert className="h-4 w-4" />
              {t('nav.fraudAdvisory')}
            </a>
            {onOpenAdmin && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="px-2 py-1.5 rounded-md text-muted-foreground hover:text-foreground flex items-center gap-2 text-xs font-semibold"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Showroom Owner Portal</span>
              </button>
            )}
          </nav>

          <div className="pt-3 border-t border-border/60 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {isKannada ? "ನೇರ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು" : "Direct Showroom Lines"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
                className="flex items-center gap-2 p-2 rounded-md border border-border/80 bg-card text-sm font-semibold text-primary"
              >
                <Phone className="h-4 w-4" />
                <span>{OWNER_CONFIG.contact.primaryPhone}</span>
              </a>
              <a
                href={`tel:${OWNER_CONFIG.contact.secondaryPhone}`}
                className="flex items-center gap-2 p-2 rounded-md border border-border/80 bg-card text-sm font-semibold text-primary"
              >
                <Phone className="h-4 w-4" />
                <span>{OWNER_CONFIG.contact.secondaryPhone}</span>
              </a>
            </div>
            <a
              href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent(
                isKannada
                  ? OWNER_CONFIG.contact.whatsappPrefillMessageKn
                  : OWNER_CONFIG.contact.whatsappPrefillMessageEn
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block pt-2"
            >
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-semibold">
                <MessageCircle className="h-4 w-4" />
                <span>{t('nav.whatsapp')}</span>
              </Button>
            </a>
            <a
              href={OWNER_CONFIG.social.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="outline" className="w-full gap-2 border-border/80 font-medium">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{t('nav.directions')}</span>
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
