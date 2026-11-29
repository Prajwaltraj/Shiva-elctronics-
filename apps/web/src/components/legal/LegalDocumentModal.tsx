import React from 'react';
import { useTranslation } from 'react-i18next';
import { X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { OWNER_CONFIG } from '@/config/ownerConfig';

export type LegalDocType = 'privacy' | 'terms' | 'seller-info' | 'grievance' | 'e-waste' | 'accessibility';

interface LegalDocumentModalProps {
  type: LegalDocType | null;
  onClose: () => void;
}

export const LegalDocumentModal: React.FC<LegalDocumentModalProps> = ({ type, onClose }) => {
  const { i18n } = useTranslation();
  const isKannada = i18n.language === 'kn';

  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-3xl max-h-[85vh] rounded-2xl bg-background border shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b flex items-center justify-between bg-muted/30">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-bold text-foreground">
              {type === 'privacy' && (isKannada ? "ಗೌಪ್ಯತಾ ನೀತಿ (DPDP Act 2023)" : "Privacy Notice (DPDP Act 2023)")}
              {type === 'terms' && (isKannada ? "ಸೇವಾ ನಿಯಮಗಳು & ಷರತ್ತುಗಳು" : "Terms of Service & In-Store Policies")}
              {type === 'seller-info' && (isKannada ? "ಮಾರಾಟಗಾರರ ಶಾಸನಬದ್ಧ ಮಾಹಿತಿ" : "Statutory Seller Information")}
              {type === 'grievance' && (isKannada ? "ದೂರು ನಿವಾರಣಾ ವ್ಯವಸ್ಥೆ" : "Grievance Redressal Mechanism")}
              {type === 'e-waste' && (isKannada ? "ಇ-ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣಾ ಮಾಹಿತಿ" : "E-Waste Recycling & Take-Back")}
              {type === 'accessibility' && (isKannada ? "ಪ್ರವೇಶಸಾಧ್ಯತೆ ಹೇಳಿಕೆ" : "Accessibility Statement (WCAG 2.2 AA)")}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Content Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-foreground/90 leading-relaxed">
          {/* =========================================================================
              DOCUMENT 1: PRIVACY NOTICE (DPDP ACT 2023 & RULES 2025)
              ========================================================================= */}
          {type === 'privacy' && (
            <div className="space-y-4">
              <Badge variant="gold">DPDP Act 2023 & DPDP Rules 2025 Compliant</Badge>
              <p>
                <strong>Shiva's Electronics & Home Appliances</strong> ("We", "Our", "Showroom"), located on B.H. Road, Bhadravathi, Karnataka, is committed to safeguarding your personal data in strict compliance with the Digital Personal Data Protection Act, 2023 (DPDP Act 2023).
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">1. Data Minimisation & What We Collect</h4>
              <p>
                We only collect minimal data voluntarily submitted by you via our enquiry or service request forms:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                <li><strong>Full Name</strong> (to address and identify your enquiry).</li>
                <li><strong>Mobile Phone Number</strong> (to call or message regarding in-store stock, pricing, or service scheduling).</li>
                <li><strong>Optional Message / Locality</strong> (to understand your appliance requirements).</li>
              </ul>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-800">
                NO SENSITIVE DATA COLLECTED: We never collect, store, or request Aadhaar numbers, PAN cards, bank passwords, debit/credit card CVVs, or biometric information.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">2. Purpose of Collection</h4>
              <p>
                Your phone number is used strictly for: (a) Responding to your specific product or service enquiry, and (b) If you gave explicit unticked consent, sending occasional festive showroom discounts. You can withdraw consent at any time.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">3. Storage Limitation & Automated Retention Sweeping</h4>
              <p>
                Customer enquiry records are automatically purged and deleted from our databases after <strong>12 months</strong> from the date of submission. We do not retain stale contact records.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">4. Protection of Children</h4>
              <p>
                Our website and showroom services are intended strictly for adults (aged 18 and above). We do not knowingly process data of minors.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">5. Your Statutory Rights</h4>
              <p>
                Under the DPDP Act 2023, you hold the right to: (a) Access a summary of personal data held, (b) Correct or update your phone number, (c) Request complete erasure of your data, and (d) Nominate an individual in the event of incapacity. Contact our Grievance Officer below to exercise these rights within 30 days.
              </p>
            </div>
          )}

          {/* =========================================================================
              DOCUMENT 2: TERMS OF SERVICE
              ========================================================================= */}
          {type === 'terms' && (
            <div className="space-y-4">
              <Badge variant="outline">Consumer Protection Act 2019</Badge>
              <p>
                Welcome to the official website of <strong>Shiva's Electronics & Home Appliances</strong>. By accessing this website, you agree to these transparent terms:
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">1. Offline Showroom Sales Model</h4>
              <p>
                In Phase 1, this website serves strictly as an informational and discovery platform for our physical showroom in Bhadravathi. <strong>No online payments or transactions take place through this website.</strong> All final purchases, warranty invoices, and payments occur in-store at our B.H. Road showroom.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">2. Maximum Retail Price (MRP) & Tax Inclusivity</h4>
              <p>
                All prices displayed on this website represent the Maximum Retail Price (MRP) inclusive of all applicable statutory taxes (GST) in accordance with the Legal Metrology (Packaged Commodities) Rules, 2011. Showroom festival discounts, trade-in exchange bonuses, and special offers are subject to in-store validation.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">3. Manufacturer Warranty & Product Inspection</h4>
              <p>
                All electronics sold are covered by official manufacturer warranties (Sony, LG, Samsung, Daikin, etc.). We encourage customers to inspect products, verify sealed packaging, and witness live testing at our showroom prior to delivery.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">4. Prohibition of Unlawful Activities</h4>
              <p>
                Users agree not to flood inquiry forms, inject malicious scripts, or misrepresent their identity.
              </p>
            </div>
          )}

          {/* =========================================================================
              DOCUMENT 3: SELLER INFORMATION (CONSUMER PROTECTION E-COMMERCE RULES)
              ========================================================================= */}
          {type === 'seller-info' && (
            <div className="space-y-4">
              <Badge variant="gold">Consumer Protection (E-Commerce) Rules 2020 / 2026</Badge>
              <p>
                In full transparency and adherence to Rule 4 and Rule 5 of the Consumer Protection (E-Commerce) Rules, here are our registered showroom details:
              </p>

              <div className="p-4 rounded-xl border bg-muted/40 space-y-3 text-xs">
                <div>
                  <span className="font-bold text-foreground block">Legal Entity Name:</span>
                  <span>{OWNER_CONFIG.shop.name}</span>
                </div>
                <div>
                  <span className="font-bold text-foreground block">GSTIN (Goods and Services Tax Identification Number):</span>
                  {/* === OWNER_CONFIG: {{SHOP_GSTIN}} === */}
                  <code className="font-mono bg-background px-1.5 py-0.5 rounded border">
                    {OWNER_CONFIG.shop.gstin}
                  </code>
                </div>
                <div>
                  <span className="font-bold text-foreground block">Registered Showroom Address:</span>
                  <span>{OWNER_CONFIG.shop.address.fullAddress}</span>
                </div>
                <div>
                  <span className="font-bold text-foreground block">Customer Service Phone Numbers:</span>
                  <span>{OWNER_CONFIG.contact.primaryPhone} (Mobile) | {OWNER_CONFIG.contact.secondaryPhone} (Landline)</span>
                </div>
                <div>
                  <span className="font-bold text-foreground block">Customer Support Email:</span>
                  <span>{OWNER_CONFIG.contact.email}</span>
                </div>
                <div>
                  <span className="font-bold text-foreground block">Operating Hours:</span>
                  <span>{OWNER_CONFIG.shop.timings.weekdays} | {OWNER_CONFIG.shop.timings.sunday}</span>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              DOCUMENT 4: GRIEVANCE REDRESSAL (DPDP SEC 8)
              ========================================================================= */}
          {type === 'grievance' && (
            <div className="space-y-4">
              <Badge variant="gold">Statutory Grievance Redressal Mechanism</Badge>
              <p>
                Under the DPDP Act 2023 and Consumer Protection Rules, any consumer or data principal may file a grievance regarding data privacy, product inquiries, or service resolution.
              </p>

              <div className="p-5 rounded-xl border bg-primary/5 space-y-3 text-xs">
                <h4 className="font-bold text-sm text-primary">Designated Grievance Redressal Officer</h4>
                <div>
                  <span className="font-bold block text-foreground">Officer Name:</span>
                  {/* === OWNER_CONFIG: {{GRIEVANCE_OFFICER_NAME}} === */}
                  <span>{OWNER_CONFIG.grievance.officerName}</span>
                </div>
                <div>
                  <span className="font-bold block text-foreground">Designation:</span>
                  <span>{OWNER_CONFIG.grievance.officerTitle}</span>
                </div>
                <div>
                  <span className="font-bold block text-foreground">Direct Email:</span>
                  {/* === OWNER_CONFIG: {{GRIEVANCE_OFFICER_EMAIL}} === */}
                  <a href={`mailto:${OWNER_CONFIG.grievance.officerEmail}`} className="text-primary underline">
                    {OWNER_CONFIG.grievance.officerEmail}
                  </a>
                </div>
                <div>
                  <span className="font-bold block text-foreground">Direct Calling Phone:</span>
                  <span>{OWNER_CONFIG.grievance.officerPhone}</span>
                </div>
                <div>
                  <span className="font-bold block text-foreground">Physical Office Address:</span>
                  <span>{OWNER_CONFIG.shop.address.fullAddress}</span>
                </div>
              </div>

              <h4 className="font-bold text-base text-foreground pt-2">Statutory Resolution Timeline</h4>
              <p>
                Every grievance filed will receive an automated or written acknowledgement with a unique ticket number within <strong>48 hours</strong>, and a final resolution within <strong>30 days</strong>. If unsatisfied, data principals have the statutory right to escalate to the Data Protection Board of India.
              </p>
            </div>
          )}

          {/* =========================================================================
              DOCUMENT 5: E-WASTE MANAGEMENT (RULES 2022)
              ========================================================================= */}
          {type === 'e-waste' && (
            <div className="space-y-4">
              <Badge variant="gold">E-Waste (Management) Rules, 2022</Badge>
              <p>
                Electronic waste contains hazardous materials such as lead, mercury, and cadmium that can damage soil and groundwater if disposed of in municipal trash. Shiva's Electronics is committed to environmentally sound disposal.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">Our Take-Back Program</h4>
              <p>
                Customers purchasing new home appliances (TVs, ACs, Refrigerators, Washing Machines) can deposit their old, discarded electronics at our B.H. Road showroom collection point.
              </p>

              <div className="p-4 rounded-xl border bg-muted/40 space-y-2 text-xs">
                <div>
                  <span className="font-bold text-foreground block">Authorized E-Waste Recycling Partner:</span>
                  {/* === OWNER_CONFIG: {{E_WASTE_PARTNER_INFO}} === */}
                  <span>{OWNER_CONFIG.compliance.eWasteRecyclingPartner}</span>
                </div>
                <div>
                  <span className="font-bold text-foreground block">Collection Helpline:</span>
                  <span>{OWNER_CONFIG.compliance.eWasteContactNumber}</span>
                </div>
              </div>

              <h4 className="font-bold text-base text-foreground pt-2">Dos and Don'ts for Consumers</h4>
              <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                <li><strong>DO:</strong> Hand over end-of-life appliances to our showroom or certified recyclers.</li>
                <li><strong>DO:</strong> Disconnect all power cables safely before handing over.</li>
                <li><strong>DON'T:</strong> Dump electronic waste in regular household garbage bins.</li>
                <li><strong>DON'T:</strong> Hand over unboxed tube TVs or CRT glass to informal scrap dealers who smash them open.</li>
              </ul>
            </div>
          )}

          {/* =========================================================================
              DOCUMENT 6: ACCESSIBILITY STATEMENT (WCAG 2.2 AA)
              ========================================================================= */}
          {type === 'accessibility' && (
            <div className="space-y-4">
              <Badge variant="gold">Rights of Persons with Disabilities Act 2016 & WCAG 2.2 AA</Badge>
              <p>
                Shiva's Electronics & Home Appliances is committed to ensuring digital accessibility for all people, including persons with visual, auditory, motor, or cognitive disabilities.
              </p>

              <h4 className="font-bold text-base text-foreground pt-2">Measures Taken</h4>
              <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                <li><strong>Reduced Motion:</strong> Full support for <code>prefers-reduced-motion</code> across all animations.</li>
                <li><strong>Bilingual Accessibility:</strong> Full English and Kannada support with self-hosted Noto Sans Kannada for zero layout shifts.</li>
                <li><strong>Color Contrast:</strong> Minimum 4.5:1 text-to-background contrast ratio across all headings and body copy.</li>
                <li><strong>Keyboard Navigation:</strong> All interactive elements, buttons, and form inputs are navigable using standard <code>Tab</code> and <code>Enter</code> keys with visible focus rings.</li>
                <li><strong>Screen Reader Semantic Tags:</strong> Proper HTML5 landmark regions (<code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;footer&gt;</code>) and ARIA labels.</li>
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t bg-muted/20 flex items-center justify-end">
          <Button onClick={onClose} variant="outline" size="sm">
            {isKannada ? "ಮುಚ್ಚಿ" : "Close"}
          </Button>
        </div>
      </div>
    </div>
  );
};
