/**
 * Quiet Luxury #3: Architectural fading golden divider with emerald-gold diamond centerpiece.
 */
export function LuxuryDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 flex items-center justify-center bg-[#03130E] py-1"
    >
      <div className="flex w-full max-w-5xl items-center gap-3 px-6">
        <div className="h-[1px] flex-1 bg-gradient-to-l from-[#DFB963]/45 via-[#DFB963]/16 to-transparent" />
        <span className="h-1 w-1 rounded-full bg-[#DFB963]/55" />
        <span className="h-2.5 w-2.5 rotate-45 border border-[#F4DC96]/70 bg-gradient-to-br from-[#1BC48E] to-[#DFB963] shadow-[0_0_12px_rgba(223,185,99,0.5)]" />
        <span className="h-1 w-1 rounded-full bg-[#DFB963]/55" />
        <div className="h-[1px] flex-1 bg-gradient-to-r from-[#DFB963]/45 via-[#DFB963]/16 to-transparent" />
      </div>
    </div>
  );
}
