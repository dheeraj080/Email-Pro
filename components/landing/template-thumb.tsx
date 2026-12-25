import React from 'react';
import { ArrowRight, Check, KeyRound, MapPin, Package, Zap } from 'lucide-react';

/**
 * Bespoke miniature email previews for the blueprint cards.
 * These are decorative CSS illustrations (no network images, no render calls).
 */
export function TemplateThumb({ templateId }: { templateId: string }) {
  switch (templateId) {
    case 'welcome':
      return <WelcomeThumb />;
    case 'reset-password':
      return <ResetPasswordThumb />;
    case 'receipt':
      return <ReceiptThumb />;
    case 'newsletter':
      return <NewsletterThumb />;
    case 'welcome-v2':
      return <WelcomeV2Thumb />;
    case 'shipping-confirmation':
      return <ShippingThumb />;
    case 'tech-summit':
      return <TechSummitThumb />;
    case 'legacy-html':
      return <LegacyHtmlThumb />;
    default:
      return <WelcomeThumb />;
  }
}

function BrandTile({ className = 'bg-neutral-900' }: { className?: string }) {
  return (
    <span className={`flex h-6 w-6 items-center justify-center rounded-[7px] text-white ${className}`}>
      <Zap size={11} strokeWidth={2.6} />
    </span>
  );
}

function WelcomeThumb() {
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-[#f1f4f9] px-4 pt-4" aria-hidden="true">
      <div className="bp-email w-full max-w-[246px]">
        <div className="mb-2 text-center">
          <div className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-[8px] bg-indigo-600 text-white shadow-sm shadow-indigo-600/30">
            <Zap size={11} strokeWidth={2.6} />
          </div>
          <div className="text-[5.5px] font-extrabold uppercase tracking-[0.22em] text-indigo-600">Linear Core</div>
        </div>
        <div className="rounded-[10px] border border-slate-200/80 bg-white p-3.5 shadow-[0_8px_18px_-12px_rgba(15,23,42,0.28)]">
          <div className="mb-1.5 text-[5px] font-extrabold uppercase tracking-[0.16em] text-indigo-600">Workspace activated</div>
          <div className="text-[14px] font-bold leading-[1.15] tracking-[-0.03em] text-neutral-900">Welcome to Linear, Alex.</div>
          <p className="mt-1.5 text-[6.5px] leading-[1.6] text-neutral-500">
            Your high-performance workspace is ready. Here&apos;s how to get started in under two minutes.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1 rounded-[5px] bg-neutral-900 px-2.5 py-1.5 text-[6px] font-semibold text-white">
            Launch Workspace <ArrowRight size={7} />
          </div>
        </div>
        <div className="mt-2 rounded-[9px] border border-slate-200/80 bg-white p-3 shadow-[0_6px_14px_-12px_rgba(15,23,42,0.25)]">
          <div className="mb-1.5 text-[5px] font-extrabold uppercase tracking-[0.16em] text-neutral-400">Setup checklist</div>
          <div className="flex items-center gap-1.5 text-[6.5px] font-semibold text-neutral-800">
            <span className="flex h-3 w-3 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600"><Check size={6} /></span>
            Create your workspace
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 text-[6.5px] font-semibold text-neutral-800">
            <span className="flex h-3 w-3 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-[5px] font-bold text-indigo-600">2</span>
            Invite your core team
          </div>
        </div>
      </div>
    </div>
  );
}

function ResetPasswordThumb() {
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-[#faf7f2] px-4 pt-4" aria-hidden="true">
      <div className="bp-email w-full max-w-[220px]">
        <div className="mb-3 flex justify-center">
          <BrandTile />
        </div>
        <div className="rounded-[11px] border border-neutral-200/80 bg-white p-3.5 shadow-[0_8px_18px_-12px_rgba(15,23,42,0.25)]">
          <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-[8px] border border-rose-100 bg-rose-50 text-rose-500">
            <KeyRound size={12} />
          </div>
          <div className="text-[13px] font-bold leading-tight tracking-[-0.03em] text-neutral-900">Reset your password</div>
          <p className="mt-1 text-[6px] leading-[1.6] text-neutral-500">
            We received a request to authorize a password change for your account.
          </p>
          <div className="mt-2.5 rounded-[8px] border border-neutral-100 bg-neutral-50 px-2 py-2.5 text-center">
            <div className="text-[4.5px] font-bold uppercase tracking-[0.14em] text-neutral-400">Temporary verification PIN</div>
            <div className="lp-mono mt-1 text-[13px] font-bold tracking-[0.2em] text-rose-500">842-105</div>
            <div className="mt-0.5 text-[4.5px] text-neutral-400">Expires in 10 minutes · One-time use only</div>
          </div>
          <div className="mt-2.5 rounded-[5px] bg-neutral-900 py-1.5 text-center text-[5.5px] font-semibold text-white">
            Confirm Verification Code →
          </div>
        </div>
        <div className="mt-2 rounded-[9px] border border-neutral-200/80 bg-white px-3 py-2">
          <div className="text-[5px] font-bold uppercase tracking-[0.12em] text-rose-600">Security advisory</div>
          <p className="mt-0.5 text-[5.5px] leading-[1.55] text-neutral-500">Never share this code with anyone under any circumstances.</p>
        </div>
      </div>
    </div>
  );
}

function ReceiptThumb() {
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-[#faf7f2] px-4 pt-4" aria-hidden="true">
      <div className="bp-email w-full max-w-[246px]">
        <div className="mb-2 flex justify-center">
          <BrandTile />
        </div>
        <div className="rounded-t-[11px] border border-b-0 border-neutral-900 bg-[#0b0f19] p-3.5 text-center">
          <div className="mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-[7px] border border-indigo-800 bg-indigo-950 text-indigo-300">
            <Check size={12} />
          </div>
          <div className="text-[5px] font-extrabold uppercase tracking-[0.18em] text-indigo-400">Payment received</div>
          <div className="mt-0.5 text-[13px] font-extrabold tracking-[-0.025em] text-white">Invoice Paid Successfully</div>
          <div className="lp-mono mt-0.5 text-[5px] text-neutral-400">#INV-849201-US · Oct 24, 2026</div>
        </div>
        <div className="rounded-b-[11px] border border-t-0 border-neutral-200/80 bg-white px-3.5 py-3 shadow-[0_8px_18px_-12px_rgba(15,23,42,0.25)]">
          <div className="mb-2 text-[5px] font-extrabold uppercase tracking-[0.16em] text-neutral-400">Billed items</div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[6.5px] font-bold text-neutral-900">Linear Pro Workspace</div>
              <div className="text-[5px] text-neutral-400">Annual plan · 12 seats</div>
            </div>
            <div className="lp-mono shrink-0 text-[6px] font-bold text-neutral-900">$1,152.00</div>
          </div>
          <div className="my-1.5 h-px bg-neutral-100" />
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[6.5px] font-bold text-neutral-900">Async Integration Suite</div>
              <div className="text-[5px] text-neutral-400">Add-on · 1 seat</div>
            </div>
            <div className="lp-mono shrink-0 text-[6px] font-bold text-neutral-900">$120.00</div>
          </div>
          <div className="my-2 h-px bg-neutral-200" />
          <div className="flex items-center justify-between">
            <span className="text-[6px] font-extrabold uppercase tracking-[0.08em] text-neutral-900">Total paid</span>
            <span className="lp-mono text-[9px] font-bold text-indigo-600">$1,144.80</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewsletterThumb() {
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-[#faf9f6] px-4 pt-4" aria-hidden="true">
      <div className="bp-email w-full max-w-[246px]">
        <div className="relative overflow-hidden rounded-[11px] border border-neutral-900 bg-[#0b0f19] px-3 py-3.5 text-center">
          <div className="pointer-events-none absolute -left-6 -top-6 h-16 w-16 rounded-full bg-blue-500/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-8 -right-4 h-16 w-16 rounded-full bg-indigo-500/25 blur-2xl" />
          <div className="relative text-[4.5px] font-bold uppercase tracking-[0.22em] text-indigo-400">Systems &amp; edge architecture</div>
          <div className="relative mt-1 text-[16px] font-black leading-none tracking-[-0.04em] text-white">The Edge Dispatch</div>
          <div className="relative mt-1.5 text-[5.5px] text-neutral-400">Issue #108 · April 25, 2026</div>
        </div>
        <div className="mt-2 overflow-hidden rounded-[10px] border border-neutral-200/80 bg-white shadow-[0_8px_18px_-12px_rgba(15,23,42,0.22)]">
          <div className="relative h-[52px] overflow-hidden bg-[linear-gradient(120deg,#0f172a_0%,#1e1b4b_38%,#4338ca_64%,#0ea5e9_85%,#f59e0b_100%)]">
            <div className="absolute left-4 top-3 h-12 w-12 rounded-full border border-white/25" />
            <div className="absolute left-9 top-6 h-12 w-12 rounded-full border border-white/20" />
            <div className="absolute bottom-1 right-3 h-5 w-20 rotate-[-8deg] rounded-full bg-white/15 blur-[1px]" />
          </div>
          <div className="p-3">
            <div className="text-[4.5px] font-extrabold uppercase tracking-[0.16em] text-indigo-600">Deep dive</div>
            <div className="mt-1 text-[8.5px] font-bold leading-[1.35] tracking-[-0.01em] text-neutral-900">
              Edge rendering architectures with zero-latency cold starts
            </div>
            <div className="mt-1.5 text-[7px] font-bold text-indigo-600">Read full article →</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WelcomeV2Thumb() {
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-[#eef2f7] px-4 pt-4" aria-hidden="true">
      <div className="bp-email w-full max-w-[236px]">
        <div className="mb-2 flex items-center justify-between px-0.5">
          <BrandTile className="h-5 w-5 rounded-[6px]" />
          <span className="text-[5px] font-extrabold uppercase tracking-[0.16em] text-neutral-400">Resend Core</span>
        </div>
        <div className="rounded-[11px] border border-neutral-200/80 bg-white p-3.5 shadow-[0_8px_18px_-12px_rgba(15,23,42,0.25)]">
          <div className="relative mb-2.5 h-[66px] overflow-hidden rounded-[8px] bg-[linear-gradient(135deg,#0f172a_0%,#1e1b4b_42%,#4f46e5_72%,#c026d3_100%)]">
            <div className="absolute -right-4 -top-5 h-20 w-20 rounded-full border border-white/20" />
            <div className="absolute -right-1 top-2 h-14 w-14 rounded-full border border-white/25" />
            <div className="absolute bottom-2 left-3 h-1.5 w-16 rounded-full bg-white/70" />
            <div className="absolute bottom-5 left-3 h-1.5 w-10 rounded-full bg-white/35" />
          </div>
          <div className="text-[4.5px] font-extrabold uppercase tracking-[0.16em] text-indigo-600">Welcome to Resend</div>
          <div className="mt-1 text-[12px] font-black leading-[1.15] tracking-[-0.03em] text-neutral-900">Developer-first email platform.</div>
          <p className="mt-1.5 text-[6px] leading-[1.6] text-neutral-500">
            You&apos;ve created your account. Build responsive transactional email and track performance from your app.
          </p>
          <div className="mt-2.5 inline-flex rounded-[5px] bg-neutral-900 px-2.5 py-1.5 text-[5.5px] font-semibold text-white">
            Go to Dashboard
          </div>
        </div>
      </div>
    </div>
  );
}

function ShippingThumb() {
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-[#faf7f2] px-4 pt-4" aria-hidden="true">
      <div className="bp-email w-full max-w-[246px] overflow-hidden rounded-[11px] border border-neutral-200/80 bg-white shadow-[0_8px_18px_-12px_rgba(15,23,42,0.25)]">
        <div className="relative overflow-hidden bg-[#0b0f19] px-3 py-3.5 text-center">
          <div className="pointer-events-none absolute -right-4 -top-6 h-16 w-16 rounded-full bg-indigo-600/25 blur-2xl" />
          <div className="relative text-[4.5px] font-extrabold uppercase tracking-[0.18em] text-indigo-400">Delivery status</div>
          <div className="relative mt-0.5 text-[13px] font-extrabold tracking-[-0.025em] text-white">Your order is on the way</div>
          <div className="relative mt-1 text-[5.5px] text-neutral-400">Hi Sarah, your items will arrive by Oct 24.</div>
        </div>
        <div className="border-b border-neutral-100 bg-neutral-50/60 px-3.5 py-2.5">
          <div className="grid grid-cols-3 gap-1 text-center text-[4.5px] font-bold uppercase tracking-[0.08em]">
            <span className="border-b-2 border-indigo-600 pb-1 text-indigo-600">Ordered</span>
            <span className="border-b-2 border-indigo-600 pb-1 text-indigo-600">Shipped</span>
            <span className="border-b-2 border-neutral-200 pb-1 text-neutral-400">Delivered</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[5px] text-neutral-500">
            <span>Shipped Oct 20</span>
            <span>Est. delivery Oct 24</span>
          </div>
        </div>
        <div className="p-3.5">
          <div className="mb-2 text-[5px] font-extrabold uppercase tracking-[0.16em] text-neutral-400">Shipment details</div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-neutral-200 bg-[linear-gradient(135deg,#27272a,#52525b)] text-white/70">
              <Package size={14} />
            </div>
            <div className="min-w-0">
              <div className="text-[6.5px] font-bold text-neutral-900">Aura Pro Wireless Headphones</div>
              <div className="text-[5px] text-neutral-400">Midnight Black · Qty: 1</div>
              <div className="mt-1.5 flex items-center gap-1 text-[5px] font-semibold text-emerald-600">
                <span className="h-1 w-1 rounded-full bg-emerald-500" /> In transit
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TechSummitThumb() {
  return (
    <div
      className="flex h-full w-full justify-center overflow-hidden px-4 pt-4"
      style={{ background: 'radial-gradient(120% 80% at 50% 0%, #1e1b4b 0%, #070b14 55%, #030712 100%)' }}
      aria-hidden="true"
    >
      <div className="bp-email w-full max-w-[228px] overflow-hidden rounded-[11px] border border-white/10 bg-[#090d16] shadow-[0_14px_30px_-18px_rgba(0,0,0,0.9)]">
        <div className="border-b border-white/5 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.35),transparent_65%)] px-3 pb-3.5 pt-4 text-center">
          <div className="mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-[7px] bg-white/10 text-indigo-300">
            <Zap size={11} strokeWidth={2.6} />
          </div>
          <div className="text-[4.5px] font-extrabold uppercase tracking-[0.2em] text-indigo-400">Exclusive invitation</div>
          <div className="mt-1 text-[15px] font-black leading-[1.05] tracking-[-0.035em] text-white">
            Global Tech<br />Summit 2026
          </div>
          <div className="mt-1.5 text-[5.5px] text-neutral-400">October 14–16, 2026 · San Francisco</div>
        </div>
        <div className="px-3.5 py-3">
          <p className="text-[6px] leading-[1.6] text-neutral-400">
            Hi Innovator, three days of systems design, hands-on workshops, and practical talks.
          </p>
          <div className="mt-2.5 space-y-2 rounded-[8px] border border-white/10 bg-[#0d1220] p-2.5">
            <div className="flex items-start gap-1.5">
              <span className="mt-0.5 text-indigo-400"><MapPin size={8} /></span>
              <div>
                <div className="text-[4.5px] font-extrabold uppercase tracking-[0.12em] text-indigo-400">Location</div>
                <div className="text-[6px] font-semibold text-white">Innovation Hub · San Francisco &amp; Online</div>
              </div>
            </div>
          </div>
          <div className="mt-2.5 rounded-[5px] bg-indigo-600 py-1.5 text-center text-[6px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(79,70,229,0.8)]">
            Confirm Your RSVP →
          </div>
        </div>
      </div>
    </div>
  );
}

function LegacyHtmlThumb() {
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-[#e9e7e2] px-4 pt-4" aria-hidden="true">
      <div className="bp-email w-full max-w-[238px] rounded-[3px] border border-neutral-300 bg-white p-3.5 font-serif shadow-[0_8px_18px_-12px_rgba(15,23,42,0.25)]">
        <div className="border-b border-neutral-300 pb-2 text-[5px] font-bold uppercase tracking-[0.2em] text-neutral-500">Acme Supply Co.</div>
        <div className="mt-2.5 text-[14px] font-bold leading-tight tracking-[-0.02em] text-neutral-900">Your order is confirmed.</div>
        <p className="mt-1.5 font-sans text-[6.5px] leading-[1.65] text-neutral-600">
          Thank you for your order. We&apos;ll send a shipping confirmation as soon as your parcel leaves the warehouse.
        </p>
        <table className="mt-2.5 w-full border-collapse font-sans text-[6px]">
          <tbody>
            <tr className="border-b border-neutral-200">
              <td className="py-1.5 text-neutral-700">Order number</td>
              <td className="py-1.5 text-right font-semibold text-neutral-900">#A-10482</td>
            </tr>
            <tr className="border-b border-neutral-200">
              <td className="py-1.5 text-neutral-700">Estimated arrival</td>
              <td className="py-1.5 text-right font-semibold text-neutral-900">Oct 24, 2026</td>
            </tr>
          </tbody>
        </table>
        <a className="mt-2.5 inline-block bg-[#1d4ed8] px-2.5 py-1.5 font-sans text-[5.5px] font-bold text-white">
          View your order
        </a>
        <div className="mt-2.5 border-t border-neutral-200 pt-1.5 font-sans text-[5px] leading-[1.5] text-neutral-400">
          Need help? Reply to this email or visit our support center.
        </div>
      </div>
    </div>
  );
}
