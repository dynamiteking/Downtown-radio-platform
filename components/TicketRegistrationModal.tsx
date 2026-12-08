'use client';

import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { useStore } from '../context/StoreContext';
import {
  X,
  Ticket,
  Calendar,
  MapPin,
  Clock,
  Minus,
  Plus,
  Copy,
  Check,
  Download,
  Sparkles,
  ShieldCheck,
  User,
  Mail,
  Phone,
} from 'lucide-react';

interface RegisteredPass {
  id: string;
  event_slug: string;
  event_title: string;
  event_date: string;
  event_time: string;
  venue: string;
  full_name: string;
  email: string;
  phone_number: string;
  ticket_quantity: number;
  ticket_code: string;
}

export default function TicketRegistrationModal() {
  const { ticketModalOpen, setTicketModalOpen, addToast } = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [ticketQuantity, setTicketQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pass, setPass] = useState<RegisteredPass | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const qrWrapperRef = useRef<HTMLDivElement | null>(null);

  if (!ticketModalOpen) return null;

  const handleClose = () => {
    setTicketModalOpen(false);
    setErrorMessage(null);
  };

  const handleResetAndClose = () => {
    setPass(null);
    setFullName('');
    setEmail('');
    setPhoneNumber('');
    setTicketQuantity(1);
    setErrorMessage(null);
    setTicketModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (phoneNumber.trim().length < 7) {
      setErrorMessage('Please enter a valid phone number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/register-ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          phone_number: phoneNumber.trim(),
          ticket_quantity: ticketQuantity,
          event_slug: 'last-dance-dec-26',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.registration) {
        throw new Error(data?.error || 'Registration failed. Please try again.');
      }

      setPass(data.registration as RegisteredPass);

      try {
        confetti({
          particleCount: 85,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFB834', '#FF9F1C', '#FDE68A', '#10B981'],
        });
      } catch {
        // Ignore confetti errors in headless/restricted environments
      }

      addToast(
        'Free Pass Confirmed!',
        `Ticket ${data.registration.ticket_code} issued for The Last Dance (Dec 26).`,
        'success'
      );
    } catch (err: any) {
      setErrorMessage(err?.message || 'Unable to complete registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!pass) return;
    try {
      await navigator.clipboard.writeText(pass.ticket_code);
      setCopiedCode(true);
      addToast('Ticket Code Copied', `${pass.ticket_code} copied to clipboard.`, 'gold');
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      addToast('Copy Failed', `Your code is ${pass.ticket_code}`, 'info');
    }
  };

  const handleSavePass = () => {
    if (!pass) return;
    try {
      const qrCanvas = qrWrapperRef.current?.querySelector('canvas');
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = 760;
      exportCanvas.height = 1040;
      const ctx = exportCanvas.getContext('2d');

      if (!ctx) {
        addToast('Ready to Screenshot', 'Take a screenshot of your pass to save it!', 'info');
        return;
      }

      // Background dark card
      ctx.fillStyle = '#0D0F12';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

      // Gold border accent
      ctx.strokeStyle = '#FF9F1C';
      ctx.lineWidth = 6;
      ctx.strokeRect(24, 24, exportCanvas.width - 48, exportCanvas.height - 48);

      // Header text
      ctx.fillStyle = '#FF9F1C';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DOWNTOWN RADIO • DIGITAL ENTRY PASS', exportCanvas.width / 2, 86);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 44px sans-serif';
      ctx.fillText("THE LAST DANCE '26", exportCanvas.width / 2, 148);

      ctx.fillStyle = '#FCD34D';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('DEC 26, 2026 • 9PM – 4AM WAT', exportCanvas.width / 2, 192);

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '20px sans-serif';
      ctx.fillText('Kalakuta Museum, Ikeja • Lagos', exportCanvas.width / 2, 228);

      // White QR card container
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(exportCanvas.width / 2 - 170, 270, 340, 340, 24);
      ctx.fill();

      if (qrCanvas) {
        ctx.drawImage(qrCanvas, exportCanvas.width / 2 - 140, 300, 280, 280);
      }

      // Pass metadata
      ctx.fillStyle = '#A1A1AA';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('TICKET CODE', exportCanvas.width / 2, 675);

      ctx.fillStyle = '#FFB834';
      ctx.font = '900 38px monospace';
      ctx.fillText(pass.ticket_code, exportCanvas.width / 2, 725);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(pass.full_name, exportCanvas.width / 2, 800);

      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 22px monospace';
      ctx.fillText(
        `ADMITS: ${pass.ticket_quantity} ${pass.ticket_quantity === 1 ? 'GUEST' : 'GUESTS'} (FREE PASS)`,
        exportCanvas.width / 2,
        850
      );

      ctx.fillStyle = '#71717A';
      ctx.font = '18px monospace';
      ctx.fillText('Present QR code at gate check-in • www.downtownradio.live', exportCanvas.width / 2, 955);

      const link = document.createElement('a');
      link.download = `DowntownRadio-LastDance-${pass.ticket_code}.png`;
      link.href = exportCanvas.toDataURL('image/png');
      link.click();

      addToast('Pass Downloaded', 'Digital Entry Pass saved as PNG image.', 'success');
    } catch {
      addToast('Screenshot Ready', 'Screenshot this pass screen for fast entry at the gate.', 'info');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-charcoal-950/85 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-title"
    >
      <div className="relative w-full max-w-lg bg-charcoal-900 border border-gold-500/40 rounded-3xl shadow-gold-glow-lg overflow-hidden text-white flex flex-col max-h-[92vh]">
        {/* Top Accent Strip */}
        <div className="w-full h-1.5 bg-gradient-to-r from-gold-500 via-amber-400 to-yellow-300 flex-shrink-0" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-charcoal-800 text-zinc-400 hover:text-white hover:bg-charcoal-700 transition-colors z-10"
          aria-label="Close registration modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 sm:p-7 overflow-y-auto">
          {!pass ? (
            /* ========================================================= */
            /* STATE 1: 4-FIELD FREE TICKET REGISTRATION FORM            */
            /* ========================================================= */
            <div>
              {/* Header */}
              <div className="pr-8 mb-6 pb-5 border-b border-white/10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/40 text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-wider text-gold-400 mb-3">
                  <Sparkles className="w-3 h-3" />
                  <span>FREE PASS • REGISTRATION REQUIRED</span>
                </span>
                <h2
                  id="ticket-modal-title"
                  className="text-2xl sm:text-3xl font-black text-white tracking-tight"
                >
                  Last Dance — Dec 26, 2026
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 font-mono">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gold-400" />
                    <span>Kalakuta Museum, Ikeja</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gold-400" />
                    <span>9:00 PM – 4:00 AM</span>
                  </span>
                </div>
              </div>

              {errorMessage && (
                <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300 font-medium">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Field 1: Full Name */}
                <div>
                  <label
                    htmlFor="reg-full-name"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5"
                  >
                    1. Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="e.g. Tunde Balogun"
                      className="w-full py-3 pl-10 pr-4 rounded-xl bg-charcoal-800 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Field 2: Email Address */}
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5"
                  >
                    2. Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full py-3 pl-10 pr-4 rounded-xl bg-charcoal-800 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Field 3: Phone Number */}
                <div>
                  <label
                    htmlFor="reg-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5"
                  >
                    3. Phone Number (WhatsApp / Call)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={e => setPhoneNumber(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full py-3 pl-10 pr-4 rounded-xl bg-charcoal-800 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Field 4: Number of Tickets (1-5 stepper + Free Total) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                    4. Number of Tickets
                  </label>
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-charcoal-800 border border-white/10">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setTicketQuantity(q => Math.max(1, q - 1))}
                        disabled={ticketQuantity <= 1}
                        className="w-9 h-9 rounded-xl bg-charcoal-900 border border-white/10 flex items-center justify-center text-white hover:border-gold-500 disabled:opacity-40 transition-colors"
                        aria-label="Decrease ticket quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center text-lg font-black font-mono text-white">
                        {ticketQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTicketQuantity(q => Math.min(5, q + 1))}
                        disabled={ticketQuantity >= 5}
                        className="w-9 h-9 rounded-xl bg-charcoal-900 border border-white/10 flex items-center justify-center text-white hover:border-gold-500 disabled:opacity-40 transition-colors"
                        aria-label="Increase ticket quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono uppercase text-zinc-400 block">
                        Total Due
                      </span>
                      <span className="text-base font-black font-mono text-emerald-400">
                        ₦0 (Free)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl font-black text-sm text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all transform active:scale-98 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-charcoal-950 border-t-transparent rounded-full animate-spin" />
                        <span>Generating Your Pass...</span>
                      </>
                    ) : (
                      <>
                        <Ticket className="w-4 h-4 text-charcoal-950" />
                        <span>Complete Registration</span>
                      </>
                    )}
                  </button>
                  <p className="mt-2.5 text-center text-[11px] text-zinc-400 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>Instant QR pass issued • Max 5 passes per registration</span>
                  </p>
                </div>
              </form>
            </div>
          ) : (
            /* ========================================================= */
            /* STATE 2: INSTANT DIGITAL ENTRY PASS WITH QR CODE          */
            /* ========================================================= */
            <div className="space-y-5">
              <div className="text-center space-y-1 pr-6 sm:pr-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-mono font-black uppercase tracking-wider text-emerald-400">
                  <Check className="w-3.5 h-3.5" />
                  <span>DIGITAL ENTRY PASS CONFIRMED</span>
                </span>
                <h2
                  id="ticket-modal-title"
                  className="text-2xl font-black text-white tracking-tight pt-1"
                >
                  You’re In for The Last Dance!
                </h2>
                <p className="text-xs text-zinc-400">
                  Present this QR code at Kalakuta Museum, Ikeja on Dec 26.
                </p>
              </div>

              {/* Ticket Pass Card */}
              <div className="relative rounded-3xl bg-gradient-to-b from-charcoal-850 to-charcoal-950 border-2 border-gold-500/50 p-5 shadow-gold-glow space-y-4">
                {/* Event Strip */}
                <div className="flex items-center justify-between pb-3 border-b border-dashed border-white/15">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold block">
                      DOWNTOWN RADIO PRESENTS
                    </span>
                    <h3 className="text-lg font-black text-white">
                      The Last Dance &apos;26
                    </h3>
                  </div>
                  <div className="text-right font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-gold-500/15 border border-gold-500/30 text-[10px] font-black text-gold-300">
                      DEC 26, 2026
                    </span>
                  </div>
                </div>

                {/* QR Code Centerpiece */}
                <div className="flex flex-col items-center justify-center py-2">
                  <div
                    ref={qrWrapperRef}
                    className="p-3.5 rounded-2xl bg-white shadow-lg border-2 border-gold-400/50"
                  >
                    <QRCodeCanvas
                      value={JSON.stringify({
                        code: pass.ticket_code,
                        event: pass.event_slug,
                        name: pass.full_name,
                        qty: pass.ticket_quantity,
                      })}
                      size={168}
                      bgColor="#FFFFFF"
                      fgColor="#0D0F12"
                      level="H"
                    />
                  </div>
                  <div className="mt-3 text-center">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                      Pass Code
                    </span>
                    <span className="text-xl font-black font-mono tracking-wider text-gold-400">
                      {pass.ticket_code}
                    </span>
                  </div>
                </div>

                {/* Holder & Admission Details */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-dashed border-white/15 text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                      Pass Holder
                    </span>
                    <span className="font-bold text-white truncate block">
                      {pass.full_name}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                      Admits
                    </span>
                    <span className="font-bold text-emerald-400 font-mono">
                      {pass.ticket_quantity} {pass.ticket_quantity === 1 ? 'Ticket' : 'Tickets'} (Free)
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                      Event Date
                    </span>
                    <span className="font-semibold text-zinc-200 inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gold-400" />
                      <span>Dec 26, 2026</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                      Venue
                    </span>
                    <span className="font-semibold text-zinc-200 truncate block">
                      Kalakuta Museum, Ikeja
                    </span>
                  </div>
                </div>
              </div>

              {/* Pass Quick Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="py-3 px-4 rounded-2xl font-bold text-xs text-white bg-charcoal-800 hover:bg-charcoal-700 border border-white/10 hover:border-gold-500/40 transition-all flex items-center justify-center gap-2"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Code Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gold-400" />
                      <span>Copy Ticket Code</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSavePass}
                  className="py-3 px-4 rounded-2xl font-black text-xs text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-charcoal-950" />
                  <span>Save / Screenshot Pass</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full py-2 text-xs text-zinc-400 hover:text-white transition-colors font-mono"
              >
                Register Another Guest or Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
