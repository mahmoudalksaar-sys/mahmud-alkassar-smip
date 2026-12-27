import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroStage = document.getElementById('hero-scrollytelling');
      if (heroStage) {
        const rect = heroStage.getBoundingClientRect();
        // Appear only after passing the hero scrollytelling stage
        setVisible(rect.bottom <= window.innerHeight * 0.65);
      } else {
        setVisible(window.scrollY > window.innerHeight * 3.5);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const url = buildWhatsAppUrl(
    `السلام عليكم أستاذ ${BRAND_CONFIG.ownerNameAr}، أرغب بالاستفسار عن برنامج دعم المؤثرين من DXN (SMIP).`,
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل عبر واتساب مع محمود الكسار"
          initial={{ opacity: 0, scale: 0.75, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 18 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="group fixed bottom-6 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#1BC48E]/40 bg-gradient-to-l from-[#0E7C5B] to-[#084C37] px-4 py-3 text-[#F6F2E9] shadow-[0_14px_34px_rgba(14,124,91,0.45)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#DFB963]/70"
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28D49E] opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#28D49E]" />
          </span>
          <MessageCircle className="h-5 w-5 text-[#F4DC96]" />
          <span className="hidden font-ui text-sm font-semibold sm:inline">تواصل مباشر</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
