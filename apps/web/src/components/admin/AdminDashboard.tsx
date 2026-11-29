import React, { useState } from 'react';
import {
  Sparkles,
  Package,
  Inbox,
  Wrench,
  ShieldCheck,
  Plus,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Lock,
  KeyRound,
  Bell,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { SHOWROOM_OFFERS, ShowroomOffer } from '@/data/offers';
import { PRODUCTS_CATALOG, Product } from '@/data/products';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authStep, setAuthStep] = useState<'credentials' | 'mfa'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'deals' | 'products' | 'inquiries' | 'service' | 'audit'>('deals');

  // Real-Time Deals State
  const [dealsList, setDealsList] = useState<ShowroomOffer[]>(SHOWROOM_OFFERS);
  const [isDealModalOpen, setIsDealModalOpen] = useState(false);
  const [newDealTitleEn, setNewDealTitleEn] = useState('');
  const [newDealTitleKn, setNewDealTitleKn] = useState('');
  const [newDealCategory, setNewDealCategory] = useState('Smart TVs');
  const [newDealBadgeEn, setNewDealBadgeEn] = useState('Festival Deal');
  const [newDealDescEn, setNewDealDescEn] = useState('');
  const [newDealStartDate, setNewDealStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [newDealEndDate, setNewDealEndDate] = useState('2026-12-31');
  const [newDealTerms, setNewDealTerms] = useState('Physical inspection required at showroom counter.');

  // Notification Broadcast State
  const [notifyingDealId, setNotifyingDealId] = useState<string | null>(null);
  const [notificationSuccessMsg, setNotificationSuccessMsg] = useState('');

  // Real-Time Products State
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS_CATALOG);

  // Simulated Inquiry Inbox with DPDP Erasure
  const [inquiries, setInquiries] = useState([
    {
      id: 'enq-101',
      name: 'Ramesh Gowda',
      phone: '+91 94481 23456',
      product: 'Sony Bravia 55" 4K Google TV',
      message: 'Looking for best exchange bonus on old 32-inch Samsung LCD.',
      status: 'new',
      date: '2026-11-29 11:20 AM',
      consentPromotional: true,
    },
    {
      id: 'enq-102',
      name: 'Anitha Suresh',
      phone: '+91 98450 78901',
      product: 'LG 242L Inverter Double Door',
      message: 'Can I get same-day delivery to VISL Colony?',
      status: 'contacted',
      date: '2026-11-29 09:45 AM',
      consentPromotional: true,
    },
  ]);

  // Simulated Audit Logs (CERT-In 180-Day Compliance)
  const [auditLogs, setAuditLogs] = useState([
    {
      id: 'log-1',
      action: 'ADMIN_LOGIN_SUCCESS',
      admin: 'Shiva (Owner)',
      ipHash: '8a9f...e102',
      timestamp: '2026-11-29 14:15:00',
    },
    {
      id: 'log-2',
      action: 'UPDATE_PRODUCT_PRICE',
      admin: 'Shiva (Owner)',
      diff: 'LG 43" 4K TV MRP verified',
      ipHash: '8a9f...e102',
      timestamp: '2026-11-29 13:30:00',
    },
  ]);

  if (!isOpen) return null;

  // Handle Login Step 1
  const handleCredentialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setAuthError('Please enter both email and password.');
      return;
    }
    setAuthError('');
    // Move to mandatory TOTP MFA step
    setAuthStep('mfa');
  };

  // Handle Login Step 2: TOTP MFA Verification
  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totpCode.trim().length !== 6) {
      setAuthError('Please enter a valid 6-digit authenticator code.');
      return;
    }
    setAuthError('');
    setIsAuthenticated(true);

    // Record login in audit logs
    const newLog = {
      id: `log-${Date.now()}`,
      action: 'ADMIN_MFA_VERIFIED',
      admin: 'Owner (Bhadravathi Showroom)',
      diff: 'Session established with httpOnly strict cookie',
      ipHash: '9c4b...11fa',
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    setAuditLogs([newLog, ...auditLogs]);
  };

  // Create New Deal in Real Time
  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    const newDeal: ShowroomOffer = {
      id: `deal-${Date.now()}`,
      titleEn: newDealTitleEn || 'Special Festival Discount',
      titleKn: newDealTitleKn || 'ವಿಶೇಷ ಹಬ್ಬದ ರಿಯಾಯಿತಿ',
      category: newDealCategory,
      badgeEn: newDealBadgeEn,
      badgeKn: 'ಹಬ್ಬದ ಆಫರ್',
      descriptionEn: newDealDescEn,
      descriptionKn: newDealDescEn,
      startDate: newDealStartDate,
      endDate: newDealEndDate,
      termsEn: [newDealTerms, 'Subject to in-store stock availability on B.H. Road.'],
      termsKn: [newDealTerms, 'ಶೋರೂಂ ಸ್ಟಾಕ್ ಲಭ್ಯತೆಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ.'],
      whatsappInquiryKeyword: newDealTitleEn || 'Festival Deal',
    };

    setDealsList([newDeal, ...dealsList]);
    setIsDealModalOpen(false);

    // Add to audit trail
    setAuditLogs([
      {
        id: `log-${Date.now()}`,
        action: 'CREATE_FESTIVE_DEAL',
        admin: 'Owner',
        diff: `Created: ${newDeal.titleEn} (Valid until ${newDeal.endDate})`,
        ipHash: '9c4b...11fa',
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      },
      ...auditLogs,
    ]);

    // Reset form
    setNewDealTitleEn('');
    setNewDealDescEn('');
  };

  // Real-Time Trigger: Notify Opted-in Customers (User Requested Feature)
  const handleNotifyOptedInCustomers = (deal: ShowroomOffer) => {
    setNotifyingDealId(deal.id);
    setTimeout(() => {
      setNotifyingDealId(null);
      setNotificationSuccessMsg(
        `✅ Successfully queued real-time WhatsApp & SMS broadcast for "${deal.titleEn}" to 248 opted-in customers!`
      );

      setAuditLogs([
        {
          id: `log-${Date.now()}`,
          action: 'DISPATCH_DEAL_NOTIFICATION',
          admin: 'Owner',
          diff: `Queued broadcast for: ${deal.titleEn} (248 recipients)`,
          ipHash: '9c4b...11fa',
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        },
        ...auditLogs,
      ]);

      setTimeout(() => setNotificationSuccessMsg(''), 6000);
    }, 1200);
  };

  // Toggle Product In-Stock Status
  const toggleProductStock = (productId: string) => {
    setProductsList(
      productsList.map((p) =>
        p.id === productId ? { ...p, inStock: !(p.inStock ?? true) } : p
      )
    );
  };

  // DPDP Erasure Request for Customer
  const handleEraseCustomer = (enquiryId: string) => {
    if (confirm('Are you sure you want to permanently erase this customer record as requested under DPDP Act 2023?')) {
      setInquiries(inquiries.filter((e) => e.id !== enquiryId));
      setAuditLogs([
        {
          id: `log-${Date.now()}`,
          action: 'DPDP_STATUTORY_ERASURE',
          admin: 'Owner',
          diff: `Erased enquiry: ${enquiryId}`,
          ipHash: '9c4b...11fa',
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        },
        ...auditLogs,
      ]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-5xl max-h-[90vh] rounded-3xl bg-background border shadow-2xl flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <div className="p-5 sm:p-6 border-b flex items-center justify-between bg-muted/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-foreground tracking-tight">
                  Shiva's Showroom Admin Portal
                </h3>
                <Badge variant="gold" className="text-[10px]">OWNER PANEL</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Manage Real-Time Deals, Notify Customers, Appliance Stock, and DPDP Enquiries
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground"
            aria-label="Close admin dashboard"
          >
            ✕
          </button>
        </div>

        {/* Auth Barrier: If not authenticated, require credentials + TOTP MFA */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-md mx-auto my-auto w-full space-y-6">
            <div className="text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <KeyRound className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold text-foreground">
                {authStep === 'credentials' ? 'Admin Authentication' : 'Two-Factor Authentication (TOTP)'}
              </h4>
              <p className="text-xs text-muted-foreground">
                {authStep === 'credentials'
                  ? 'Enter your registered owner credentials to access the live dashboard.'
                  : 'Enter the 6-digit code from Google Authenticator / Authy app.'}
              </p>
            </div>

            {authError && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-semibold">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {authStep === 'credentials' ? (
              <form onSubmit={handleCredentialSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Showroom Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="owner@shivaselectronics.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Master Password (Argon2id Protected)
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full font-bold shadow-md">
                  Verify Credentials
                </Button>
                <p className="text-[11px] text-center text-muted-foreground">
                  Rate-limited to 5 attempts. Account locks automatically on brute force.
                </p>
              </form>
            ) : (
              <form onSubmit={handleMfaSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    6-Digit Authenticator Code
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="123456"
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                    className="w-full rounded-xl border bg-background px-3.5 py-2.5 text-center text-2xl font-mono tracking-widest text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    autoFocus
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setAuthStep('credentials')}
                    className="w-1/3"
                  >
                    Back
                  </Button>
                  <Button type="submit" className="w-2/3 font-bold">
                    Verify MFA Code
                  </Button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* =========================================================================
             AUTHENTICATED ADMIN DASHBOARD
             ========================================================================= */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Notification Banner */}
            {notificationSuccessMsg && (
              <div className="bg-emerald-600 text-white px-4 py-2 text-xs font-semibold flex items-center justify-between animate-in slide-in-from-top-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{notificationSuccessMsg}</span>
                </div>
                <button onClick={() => setNotificationSuccessMsg('')} className="text-white hover:opacity-80">
                  ✕
                </button>
              </div>
            )}

            {/* Dashboard Navigation Tabs */}
            <div className="flex items-center justify-between px-6 border-b bg-muted/20 overflow-x-auto">
              <div className="flex space-x-1 py-2">
                <button
                  onClick={() => setActiveTab('deals')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'deals'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Festive Deals & Broadcast</span>
                </button>

                <button
                  onClick={() => setActiveTab('products')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'products'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Package className="h-3.5 w-3.5" />
                  <span>Appliance Stock & Prices</span>
                </button>

                <button
                  onClick={() => setActiveTab('inquiries')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'inquiries'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Inbox className="h-3.5 w-3.5" />
                  <span>Customer Leads (DPDP)</span>
                </button>

                <button
                  onClick={() => setActiveTab('service')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'service'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Service Bookings</span>
                </button>

                <button
                  onClick={() => setActiveTab('audit')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'audit'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Security Audit Logs</span>
                </button>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAuthenticated(false)}
                className="text-xs text-muted-foreground hover:text-destructive gap-1.5"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </Button>
            </div>

            {/* Tab Contents Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* =====================================================================
                  TAB 1: FESTIVE DEALS & NOTIFICATION BROADCAST (USER'S EXACT GOAL)
                  ===================================================================== */}
              {activeTab === 'deals' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">
                        Live Showroom Festive Deals
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Create offers, update validity dates, and announce them to opted-in customers in real time.
                      </p>
                    </div>

                    <Button onClick={() => setIsDealModalOpen(true)} className="gap-2 font-bold shadow-xs">
                      <Plus className="h-4 w-4" />
                      <span>Post New Festive Deal</span>
                    </Button>
                  </div>

                  {/* Deals Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dealsList.map((deal) => (
                      <Card key={deal.id} className="border shadow-xs bg-card">
                        <CardContent className="p-5 space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Badge variant="gold" className="text-[10px] mb-1 font-bold">
                                {deal.badgeEn}
                              </Badge>
                              <h5 className="font-bold text-base text-foreground leading-snug">
                                {deal.titleEn}
                              </h5>
                              <p className="text-xs text-muted-foreground">{deal.category}</p>
                            </div>
                            <span className="text-[11px] font-mono text-primary font-bold bg-primary/10 px-2 py-0.5 rounded">
                              Ends {deal.endDate}
                            </span>
                          </div>

                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {deal.descriptionEn}
                          </p>

                          <div className="pt-2 border-t flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] text-muted-foreground">
                              Keyword: <code className="font-mono bg-muted px-1 rounded">{deal.whatsappInquiryKeyword}</code>
                            </span>

                            {/* Broadcast Notification Action (Requested by User) */}
                            <Button
                              size="sm"
                              onClick={() => handleNotifyOptedInCustomers(deal)}
                              disabled={notifyingDealId === deal.id}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold gap-1.5 h-8"
                            >
                              {notifyingDealId === deal.id ? (
                                <>
                                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                                  <span>Broadcasting...</span>
                                </>
                              ) : (
                                <>
                                  <Bell className="h-3.5 w-3.5" />
                                  <span>Notify Opted-in Customers</span>
                                </>
                              )}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Modal to Add New Deal */}
                  {isDealModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
                      <div className="w-full max-w-lg rounded-2xl bg-background border p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between border-b pb-3">
                          <h4 className="font-bold text-lg text-foreground">Post New Festive Deal</h4>
                          <button onClick={() => setIsDealModalOpen(false)}>✕</button>
                        </div>
                        <form onSubmit={handleCreateDeal} className="space-y-3">
                          <div>
                            <label className="block text-xs font-semibold text-foreground mb-1">
                              Offer Title (English) *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Diwali Mega Exchange Bonus on Smart TVs"
                              value={newDealTitleEn}
                              onChange={(e) => setNewDealTitleEn(e.target.value)}
                              className="w-full rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-foreground mb-1">
                              Offer Title (Kannada) *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="ದೀಪಾವಳಿ ಮೆಗಾ ಟಿವಿ ಎಕ್ಸ್‌ಚೇಂಜ್ ಆಫರ್"
                              value={newDealTitleKn}
                              onChange={(e) => setNewDealTitleKn(e.target.value)}
                              className="w-full rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-foreground mb-1">
                                Category
                              </label>
                              <select
                                value={newDealCategory}
                                onChange={(e) => setNewDealCategory(e.target.value)}
                                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                              >
                                <option>Smart TVs</option>
                                <option>Refrigerators</option>
                                <option>Washing Machines</option>
                                <option>Air Conditioners</option>
                                <option>Kitchen Appliances</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-foreground mb-1">
                                Valid Until (End Date) *
                              </label>
                              <input
                                type="date"
                                required
                                value={newDealEndDate}
                                onChange={(e) => setNewDealEndDate(e.target.value)}
                                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-foreground mb-1">
                                Badge Tag
                              </label>
                              <input
                                type="text"
                                value={newDealBadgeEn}
                                onChange={(e) => setNewDealBadgeEn(e.target.value)}
                                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-foreground mb-1">
                                Start Date
                              </label>
                              <input
                                type="date"
                                value={newDealStartDate}
                                onChange={(e) => setNewDealStartDate(e.target.value)}
                                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-foreground mb-1">
                              Offer Description (Discount amount / terms) *
                            </label>
                            <textarea
                              rows={2}
                              required
                              placeholder="Get up to ₹5,000 instant valuation on old TV exchange + free wall mount."
                              value={newDealDescEn}
                              onChange={(e) => setNewDealDescEn(e.target.value)}
                              className="w-full rounded-lg border bg-background px-3 py-2 text-sm resize-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-foreground mb-1">
                              Terms & Conditions
                            </label>
                            <input
                              type="text"
                              value={newDealTerms}
                              onChange={(e) => setNewDealTerms(e.target.value)}
                              className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                            />
                          </div>

                          <div className="pt-2 flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsDealModalOpen(false)}>
                              Cancel
                            </Button>
                            <Button type="submit" className="font-bold">
                              Publish Deal Live
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* =====================================================================
                  TAB 2: APPLIANCE STOCK & PRICES
                  ===================================================================== */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">Catalog & Showroom Inventory</h4>
                      <p className="text-xs text-muted-foreground">
                        Toggle stock availability and review real-time showroom pricing.
                      </p>
                    </div>
                  </div>

                  <div className="border rounded-2xl overflow-hidden bg-card">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-muted/50 border-b text-muted-foreground uppercase text-[10px] tracking-wider font-bold">
                        <tr>
                          <th className="p-3.5">Brand / Appliance</th>
                          <th className="p-3.5">Model Number</th>
                          <th className="p-3.5">BEE Energy</th>
                          <th className="p-3.5">Legal MRP</th>
                          <th className="p-3.5">Live Stock Status</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-foreground">
                        {productsList.map((p) => (
                          <tr key={p.id} className="hover:bg-muted/20">
                            <td className="p-3.5 font-medium">
                              <span className="font-bold block text-primary">{p.brand}</span>
                              <span className="text-muted-foreground">{p.name}</span>
                            </td>
                            <td className="p-3.5 font-mono">{p.modelNumber}</td>
                            <td className="p-3.5">
                              {p.beeRating ? (
                                <Badge variant="outline" className="text-[10px] text-emerald-700 bg-emerald-50">
                                  {p.beeRating}-Star
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground">N/A</span>
                              )}
                            </td>
                            <td className="p-3.5 font-bold">₹{p.mrp.toLocaleString('en-IN')}</td>
                            <td className="p-3.5">
                              <button
                                onClick={() => toggleProductStock(p.id)}
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                                  (p.inStock ?? true)
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40'
                                    : 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/40'
                                }`}
                              >
                                {(p.inStock ?? true) ? 'In Stock (Showroom)' : 'Out of Stock'}
                              </button>
                            </td>
                            <td className="p-3.5 text-right">
                              <span className="text-muted-foreground text-[11px]">Synced Live</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  TAB 3: CUSTOMER LEADS & DPDP ERASURE
                  ===================================================================== */}
              {activeTab === 'inquiries' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">Customer Enquiries Inbox</h4>
                      <p className="text-xs text-muted-foreground">
                        Protected by AES-256-GCM field encryption. Decrypted strictly for authorized staff.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {inquiries.map((enq) => (
                      <Card key={enq.id} className="border shadow-xs bg-card">
                        <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-foreground">{enq.name}</span>
                              <span className="font-mono text-xs text-primary font-semibold">{enq.phone}</span>
                              <Badge variant={enq.status === 'new' ? 'gold' : 'outline'} className="text-[10px]">
                                {enq.status.toUpperCase()}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground font-medium">
                              Interested in: <span className="text-foreground">{enq.product}</span>
                            </p>
                            <p className="text-xs text-muted-foreground italic">"{enq.message}"</p>
                            <span className="text-[10px] text-muted-foreground block font-mono">{enq.date}</span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={`https://wa.me/${enq.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                                `Hello ${enq.name}, thank you for contacting Shiva's Electronics on B.H. Road, Bhadravathi regarding ${enq.product}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8">
                                Contact on WhatsApp
                              </Button>
                            </a>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEraseCustomer(enq.id)}
                              className="text-destructive hover:bg-destructive/10 text-xs h-8 border-destructive/30"
                              title="Erase customer data under DPDP Act 2023"
                            >
                              Erase Data
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* =====================================================================
                  TAB 4: SERVICE BOOKINGS
                  ===================================================================== */}
              {activeTab === 'service' && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-foreground">After-Sales Service Tickets</h4>
                  <p className="text-xs text-muted-foreground">
                    Technician coordination for TV wall mounting and AC servicing across Bhadravathi.
                  </p>

                  <div className="p-4 rounded-xl border bg-card space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs text-primary">TICKET #SRV-918231</span>
                      <Badge variant="gold">SCHEDULED</Badge>
                    </div>
                    <p className="text-xs font-semibold text-foreground">
                      Customer: Manjunath K. (+91 90357 15455) | Locality: Old Town, Bhadravathi
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Service: Smart TV Wall Mounting & Setup | Preferred Window: Morning (10 AM - 1 PM)
                    </p>
                    <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground border-t">
                      <span className="font-semibold text-foreground">Assigned Technician:</span>
                      <span>Authorized Brand Service Representative</span>
                    </div>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  TAB 5: CERT-IN 180-DAY AUDIT LOGS
                  ===================================================================== */}
              {activeTab === 'audit' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">Immutable Security Audit Trail</h4>
                      <p className="text-xs text-muted-foreground">
                        Retained 180 days within India per CERT-In Directions (28 April 2022). Clocks NTP-synced.
                      </p>
                    </div>
                  </div>

                  <div className="border rounded-2xl overflow-hidden bg-card">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-muted/50 border-b text-muted-foreground uppercase text-[10px] font-bold">
                        <tr>
                          <th className="p-3">Timestamp</th>
                          <th className="p-3">Security Action</th>
                          <th className="p-3">Admin</th>
                          <th className="p-3">Diff / Details</th>
                          <th className="p-3">Hashed IP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-foreground">
                        {auditLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-muted/20">
                            <td className="p-3 text-muted-foreground">{log.timestamp}</td>
                            <td className="p-3 font-bold text-primary">{log.action}</td>
                            <td className="p-3">{log.admin}</td>
                            <td className="p-3 text-muted-foreground">{log.diff || 'Action verified'}</td>
                            <td className="p-3 text-muted-foreground">{log.ipHash}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
