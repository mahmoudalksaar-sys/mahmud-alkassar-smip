const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

interface RollingNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  digitClassName?: string;
}

/**
 * Luxury Watch-Style Odometer Rolling Digits:
 * Pure GPU translate3d vertical digit reels (zero DOM mount/unmount churn while dragging sliders).
 */
export function RollingNumber({
  value,
  prefix = '',
  suffix = '',
  className = '',
  digitClassName = '',
}: RollingNumberProps) {
  const formatted = `${prefix}${Math.round(value).toLocaleString('en-US')}${suffix}`;
  const chars = formatted.split('');

  return (
    <span
      dir="ltr"
      aria-label={formatted}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
    >
      {chars.map((char, idx) => {
        const isDigit = char >= '0' && char <= '9';
        // Stable right-aligned key (distance from right end) so adding/removing a digit keeps existing reels smooth
        const posFromRight = chars.length - 1 - idx;

        if (!isDigit) {
          return (
            <span
              key={`sep-${posFromRight}-${char}`}
              aria-hidden="true"
              className={`inline-block leading-[1.15] ${digitClassName}`}
            >
              {char}
            </span>
          );
        }

        const digit = Number(char);
        return (
          <span
            key={`col-${posFromRight}`}
            aria-hidden="true"
            className="inline-block h-[1.15em] overflow-hidden align-bottom"
          >
            <span
              className="flex flex-col will-change-transform transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translate3d(0, -${digit * 10}%, 0)` }}
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  className={`flex h-[1.15em] items-center justify-center leading-[1.15] ${digitClassName}`}
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
