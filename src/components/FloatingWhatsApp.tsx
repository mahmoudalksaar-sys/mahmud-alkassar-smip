import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useLanguage } from '../i18n/LanguageContext';

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contentSheet = document.getElementById('main-content-sheet');
      if (contentSheet) {
        const rect = contentSheet.getBoundingClientRect();
        // Appear cleanly once the lower content sheet rises above the bottom half of the viewport
        setVisible(rect.top <= window.innerHeight * 0.45);
      } else {
        setVisible(window.scrollY > window.innerHeight * 3.5);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const url = buildWhatsAppUrl(t.floating.whatsappDefaultMsg);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.whatsappAria}
          initial={{ opacity: 0, scale: 0.75, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 18 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="no-print group fixed bottom-6 right-5 z-50 hidden items-center gap-2.5 rounded-full border border-[#1BC48E]/40 bg-gradient-to-l from-[#0E7C5B] to-[#084C37] px-4 py-3 text-[#F6F2E9] shadow-[0_14px_34px_rgba(14,124,91,0.45)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#DFB963]/70 md:flex"
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28D49E] opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#28D49E]" />
          </span>
          <MessageCircle className="h-5 w-5 text-[#F4DC96]" />
          <span className="hidden font-ui text-sm font-semibold sm:inline">
            {t.floating.whatsappLabel}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
