import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Tag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES } from '../data/catalog';
import type { BagItem, OrderReceipt, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  products: Product[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  onClose,
  items,
  products,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Checkout fields
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is BagItem & { product: Product } => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );

  let discount = 0;
  if (appliedPromo && PROMO_CODES[appliedPromo]) {
    const rule = PROMO_CODES[appliedPromo];
    discount =
      rule.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : Math.min(subtotal, rule.value);
  }

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 149;
  const total = Math.max(0, subtotal - discount + shipping);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try ATELIER15 or MYNTRA200.');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !address.trim()) {
      setFormError('Please enter your full name and delivery address.');
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setFormError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setFormError('Enter a valid 6-digit delivery pincode.');
      return;
    }

    setFormError(null);
    const orderNum = `MYN-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReceipt: OrderReceipt = {
      orderId: orderNum,
      placedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      pincode: pincode.trim(),
      paymentMethod,
      items: resolvedItems.map((entry) => ({
        name: entry.product.name,
        brand: entry.product.brand,
        size: entry.size,
        colorName: entry.colorName,
        quantity: entry.quantity,
        unitPrice: entry.product.price,
      })),
      subtotal,
      discount,
      shipping,
      total,
      estimatedDelivery: 'Arrives in 2–3 business days',
    };

    setReceipt(newReceipt);
    setStep('confirmed');
    onClearBag();
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleCloseDrawer();
      }}
    >
      <div className="w-full max-w-md h-full bg-[var(--bg-surface)] text-[var(--text-primary)] border-l border-[var(--border-hairline)] flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 rounded-md hover:bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-semibold">
              {step === 'bag' && `Shopping Bag (${resolvedItems.reduce((a, b) => a + b.quantity, 0)})`}
              {step === 'checkout' && 'Express Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Bag View */}
        {step === 'bag' && (
          <>
            {/* Free Shipping Progress */}
            {resolvedItems.length > 0 && (
              <div className="px-6 py-3 bg-[var(--bg-elevated)] border-b border-[var(--border-hairline)] space-y-2">
                <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary express shipping unlocked on this order'
                    : `Add ₹${remainingForFreeShipping.toLocaleString('en-IN')} more for complimentary express shipping`}
                </p>
                <div className="w-full h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {resolvedItems.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <p className="font-display text-lg text-[var(--text-primary)]">
                    Your Atelier bag is empty
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    Explore the capsule to add tailored pieces to your bag.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-2 px-5 py-2.5 text-xs font-semibold rounded-md bg-[var(--accent)] text-[var(--accent-fg)] cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <>
                  {resolvedItems.map((entry) => (
                    <div
                      key={entry.key}
                      className="flex gap-4 pb-5 border-b border-[var(--border-hairline)] last:border-0"
                    >
                      <div className="w-24 h-20 rounded-md overflow-hidden bg-[var(--bg-elevated)] shrink-0">
                        <ResilientImage
                          src={entry.product.image}
                          alt={entry.product.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                              {entry.product.brand}
                            </p>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(entry.key)}
                              aria-label={`Remove ${entry.product.name}`}
                              className="text-[var(--text-muted)] hover:text-[var(--accent)] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                            {entry.product.name}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mt-1">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-black/15 inline-block"
                              style={{ backgroundColor: entry.colorHex }}
                              aria-hidden="true"
                            />
                            <span>{entry.colorName}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">Size {entry.size}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[var(--border-hairline)] rounded-md">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-mono-tabular font-medium">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold tabular-nums">
                            ₹{(entry.product.price * entry.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo Code Section */}
                  <form onSubmit={handleApplyPromo} className="pt-2 space-y-2">
                    <label
                      htmlFor="promo-code-input"
                      className="text-xs font-medium text-[var(--text-muted)] flex items-center gap-1.5"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span>Privilege Code (Try ATELIER15 or MYNTRA200)</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="promo-code-input"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Enter promo code"
                        className="flex-1 px-3 py-2 text-xs font-mono-tabular uppercase rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--text-primary)] placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-[var(--accent)]"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 text-xs font-semibold rounded-md border border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-xs text-[var(--accent)]">{promoError}</p>}
                    {appliedPromo && (
                      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] bg-[var(--bg-elevated)] px-3 py-2 rounded-md">
                        <span>
                          Applied <strong className="font-mono-tabular">{appliedPromo}</strong> ·{' '}
                          {PROMO_CODES[appliedPromo]?.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => setAppliedPromo(null)}
                          className="text-[var(--accent)] hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>

            {resolvedItems.length > 0 && (
              <div className="px-6 py-5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
                <dl className="space-y-2 text-sm tabular-nums">
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <dt>Subtotal</dt>
                    <dd>₹{subtotal.toLocaleString('en-IN')}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[var(--accent)]">
                      <dt>Privilege Discount</dt>
                      <dd>-₹{discount.toLocaleString('en-IN')}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <dt>Express Delivery</dt>
                    <dd>{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</dd>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[var(--text-primary)] pt-2 border-t border-[var(--border-hairline)]">
                    <dt>Total</dt>
                    <dd>₹{total.toLocaleString('en-IN')}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3.5 text-sm font-semibold rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Express Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="px-6 py-5 space-y-5">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Delivery Verification
                </h3>

                <div className="space-y-1">
                  <label htmlFor="chk-name" className="text-xs font-medium text-[var(--text-secondary)]">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full px-3 py-2 text-sm rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="chk-phone" className="text-xs font-medium text-[var(--text-secondary)]">
                      Mobile (10 digits)
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full px-3 py-2 text-sm font-mono-tabular rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="chk-pin" className="text-xs font-medium text-[var(--text-secondary)]">
                      Postal Pincode
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="560001"
                      className="w-full px-3 py-2 text-sm font-mono-tabular rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="chk-addr" className="text-xs font-medium text-[var(--text-secondary)]">
                    Street Address & Landmark
                  </label>
                  <textarea
                    id="chk-addr"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="42 Indiranagar 100ft Road, Bengaluru"
                    className="w-full px-3 py-2 text-sm rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Payment Method
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(['UPI', 'Card', 'COD'] as const).map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2.5 px-3 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--text-primary)] text-[var(--bg-surface)] border-[var(--text-primary)]'
                            : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        {method === 'COD' ? 'Cash on Delivery' : method}
                      </button>
                    );
                  })}
                </div>
                {paymentMethod === 'COD' && (
                  <p className="text-xs text-[var(--text-muted)]">
                    Pay ₹{total.toLocaleString('en-IN')} via UPI or cash upon doorstep delivery.
                    Free shipping threshold: ₹{FREE_SHIPPING_THRESHOLD.toLocaleString('en-IN')}.
                  </p>
                )}
              </div>

              {formError && (
                <p className="text-xs font-medium text-[var(--accent)]">{formError}</p>
              )}
            </div>

            <div className="px-6 py-5 border-t border-[var(--border-hairline)] space-y-3">
              <div className="flex justify-between text-sm font-semibold tabular-nums">
                <span>Payable Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 text-sm font-semibold rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] transition-colors cursor-pointer"
              >
                Confirm Order · ₹{total.toLocaleString('en-IN')}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Post-Order Confirmation Receipt */}
        {step === 'confirmed' && receipt && (
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Order Verified</span>
              </div>
              <h3 className="font-display text-2xl font-semibold">
                Order #{receipt.orderId} Confirmed — Preparing Shipment
              </h3>
              <p className="text-sm text-[var(--text-muted)]">
                {receipt.estimatedDelivery} to {receipt.customerName} ({receipt.pincode}).
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Order Date</span>
                <span className="font-mono-tabular font-medium">{receipt.placedAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Payment</span>
                <span className="font-medium">{receipt.paymentMethod}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[var(--text-muted)] shrink-0">Deliver To</span>
                <span className="text-right font-medium">
                  {receipt.address}, {receipt.pincode}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Receipt Summary
              </h4>
              <ul className="space-y-2.5 text-sm">
                {receipt.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between gap-3 tabular-nums">
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{item.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {item.colorName} · Size {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium shrink-0">
                      ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex justify-between text-base font-semibold tabular-nums">
                <span>Total Paid</span>
                <span>₹{receipt.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full py-3 text-sm font-semibold rounded-md bg-[var(--text-primary)] text-[var(--bg-surface)] cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
