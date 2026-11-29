import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, MapPin, Menu, X, ShieldAlert, Sparkles, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { OWNER_CONFIG } from '@/config/ownerConfig';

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
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      {/* Top Banner: Local Showroom Announcement & Direct Calling Numbers */}
      <div className="bg-primary px-4 py-1.5 text-xs text-white">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="font-medium">
              {isKannada
                ? "ದೀಪಾವಳಿ & ಹಬ್ಬದ ವಿಶೇಷ ಶೋರೂಂ ರಿಯಾಯಿತಿಗಳು ಲೈವ್ | ಬಿ.ಎಚ್. ರಸ್ತೆ, ಭದ್ರಾವತಿ"
                : "Live Showroom Festival Deals | Genuine Brand Warranty | B.H. Road, Bhadravathi"}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-semibold">
            {/* Both Phone numbers requested by user */}
            <a
              href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
              className="flex items-center gap-1 hover:text-accent transition-colors"
            >
              <Phone className="h-3 w-3" />
              <span>{OWNER_CONFIG.contact.primaryPhone}</span>
            </a>
            <span>|</span>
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
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Brand / Logo */}
        <a href="#home" className="flex flex-col">
          <span className="text-xl sm:text-2xl font-bold tracking-tight text-primary flex items-center gap-1.5">
            <Sparkles className="h-5 w-5 text-accent-gold inline" />
            {isKannada ? OWNER_CONFIG.shop.kannadaName : OWNER_CONFIG.shop.name}
          </span>
          <span className="text-[10px] sm:text-xs text-muted-foreground font-medium -mt-1">
            {isKannada ? OWNER_CONFIG.shop.kannadaTagline : OWNER_CONFIG.shop.tagline}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <a href="#products" className="text-foreground/80 hover:text-primary transition-colors">
            {t('nav.products')}
          </a>
          <a href="#offers" className="text-foreground/80 hover:text-primary transition-colors flex items-center gap-1">
            {t('nav.offers')}
            <Badge variant="gold" className="text-[10px] py-0 px-1.5">LIVE</Badge>
          </a>
          <a href="#trust" className="text-foreground/80 hover:text-primary transition-colors">
            {t('nav.about')}
          </a>
          <a href="#service" className="text-foreground/80 hover:text-primary transition-colors">
            {t('nav.service')}
          </a>
          <a href="#contact" className="text-foreground/80 hover:text-primary transition-colors">
            {t('nav.contact')}
          </a>
          <a
            href="#fraud-advisory"
            className="text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 text-xs font-semibold"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            {t('nav.fraudAdvisory')}
          </a>
        </nav>

        {/* Action CTAs & Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Bilingual Switcher (English / ಕನ್ನಡ) */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="font-bold text-xs h-8 px-2.5 border-primary/30 text-primary hover:bg-primary/10"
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
              className="text-muted-foreground hover:text-primary h-8 px-2"
              title="Showroom Owner Admin Portal"
              aria-label="Admin Portal"
            >
              <Lock className="h-3.5 w-3.5" />
            </Button>
          )}

          {/* WhatsApp Direct Action (Zepto/Blinkit frictionless speed) */}
          <a
            href={`https://wa.me/${OWNER_CONFIG.contact.whatsappPhone}?text=${encodeURIComponent(
              isKannada
                ? OWNER_CONFIG.contact.whatsappPrefillMessageKn
                : OWNER_CONFIG.contact.whatsappPrefillMessageEn
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex"
          >
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 h-9 font-medium shadow-sm">
              <MessageCircle className="h-4 w-4" />
              <span>{t('nav.whatsapp')}</span>
            </Button>
          </a>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b bg-background px-4 py-6 space-y-4 shadow-lg animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-3 font-medium">
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted"
            >
              {t('nav.products')}
            </a>
            <a
              href="#offers"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted flex items-center justify-between"
            >
              <span>{t('nav.offers')}</span>
              <Badge variant="gold">LIVE</Badge>
            </a>
            <a
              href="#trust"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted"
            >
              {t('nav.about')}
            </a>
            <a
              href="#service"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted"
            >
              {t('nav.service')}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted"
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

          <div className="pt-4 border-t space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {isKannada ? "ನೇರ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು" : "Direct Showroom Lines"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={`tel:${OWNER_CONFIG.contact.primaryPhone}`}
                className="flex items-center gap-2 p-2 rounded-md border text-sm font-semibold text-primary"
              >
                <Phone className="h-4 w-4" />
                <span>{OWNER_CONFIG.contact.primaryPhone}</span>
              </a>
              <a
                href={`tel:${OWNER_CONFIG.contact.secondaryPhone}`}
                className="flex items-center gap-2 p-2 rounded-md border text-sm font-semibold text-primary"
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
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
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
              <Button variant="outline" className="w-full gap-2">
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
