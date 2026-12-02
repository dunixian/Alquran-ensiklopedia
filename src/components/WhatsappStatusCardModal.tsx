import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Sparkles, X } from 'lucide-react';

interface WhatsappStatusCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  surahName: string;
  surahNumber: number;
  ayahNumber: number;
  arabicText: string;
  translationText: string;
}

export const WhatsappStatusCardModal: React.FC<WhatsappStatusCardModalProps> = ({
  isOpen,
  onClose,
  surahName,
  surahNumber,
  ayahNumber,
  arabicText,
  translationText,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const statusText = `*QS. ${surahName} [${surahNumber}] : Ayat ${ayahNumber}*\n\n${arabicText}\n\nArtinya:\n“${translationText}”\n\n— Al-Qur’an Indonesia`;

  const waUrl = `https://wa.me/?text=${encodeURIComponent(statusText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(statusText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-[#2B3933] bg-[#171F1C] p-6 text-[#F2EFE9] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#96A49E] hover:bg-[#232F2A] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 border-b border-[#26322D] pb-3">
          <Sparkles className="h-4 w-4 text-[#34D399]" />
          <h3 className="font-display text-lg font-semibold">Kartu Status WhatsApp (Format 9:16)</h3>
        </div>

        {/* 9:16 Story Card Preview Box */}
        <div className="mt-5 overflow-hidden rounded-xl border border-[#2B3933] bg-gradient-to-b from-[#0F5132] via-[#113F29] to-[#0A2619] p-6 text-center shadow-inner">
          <p className="text-[10px] font-semibold tracking-widest uppercase text-emerald-300/80">
            Al-Qur’an Indonesia · Status Story
          </p>
          <p className="mt-2 font-mono-tabular text-xs font-semibold text-white">
            QS. {surahName} [{surahNumber}] : Ayat {ayahNumber}
          </p>

          <div className="my-6 rounded-lg bg-black/20 p-4 backdrop-blur-sm">
            <p className="font-arabic text-2xl leading-[2.2] text-white" dir="rtl">
              {arabicText}
            </p>
          </div>

          <p className="text-xs italic leading-relaxed text-emerald-100/90">
            “{translationText}”
          </p>

          <div className="mt-6 border-t border-emerald-500/30 pt-3 text-[10px] tracking-wider uppercase text-emerald-300/70">
            Ensiklopedia & Mushaf Digital
          </div>
        </div>

        <p className="mt-4 text-xs text-[#96A49E] text-center">
          Format teks di atas dirancang pas untuk dibagikan sebagai status atau story WhatsApp.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2B3933] bg-[#232F2A] px-4 py-2 text-xs font-medium text-[#F2EFE9] hover:bg-[#2A3934]"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Tersalin' : 'Salin Teks Status'}</span>
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Bagikan ke WhatsApp Status</span>
          </a>
        </div>
      </div>
    </div>
  );
};
