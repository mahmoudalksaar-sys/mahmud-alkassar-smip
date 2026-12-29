export const BRAND_CONFIG = {
  ownerNameAr: 'المدرب محمود الكسار',
  ownerNameEn: 'Coach Mahmud Alkassar',
  taglineEn: 'ENTREPRENEURSHIP',
  programNameAr: 'برنامج دعم المؤثرين من DXN (SMIP)',
  // رقم واتساب محمود الكسار (مع رمز الدولة بدون 00 أو + لرابط wa.me)
  whatsappNumber: '905350167355',
  whatsappDisplay: '+90 535 016 7355',
  email: 'mk@mkdxn1.com',
  logoPath: '/logo.webp',
  sponsorCode: '826622139',
  dxnRegistrationUrl: 'https://eworld.dxn2u.com/r/?c=826622139&l=ar',
  certificatesUrl:
    'https://drive.google.com/file/d/1IJ8L-B526pQCqtFPyKXLpLbl_JultfAU/view?usp=drivesdk',
  awardsUrl: 'https://www.dxn2u.com/award/index.php',
  investorPresentationUrl:
    'https://www.dxn2u.com/investor-relations/src/ir-presentations/DXN%202QFY2027%20Analyst%20Briefing%20%26%20IR%20Presentation.pdf#page=8',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = BRAND_CONFIG.whatsappNumber.replace(/[^\d]/g, '').replace(/^00/, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
