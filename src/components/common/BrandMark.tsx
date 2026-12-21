type BrandMarkProps = {
  className?: string;
};

/**
 * Marca do AI Chess Coach: um movimento de cavalo em forma de L
 * sobre uma grelha de tabuleiro. Verde-sálvia para o percurso, dourado para a casa de destino.
 */
export function BrandMark({ className = 'h-9 w-9' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="AI Chess Coach" focusable="false">
      <rect width="48" height="48" rx="12" fill="#171f1b" />
      <rect x="1" y="1" width="46" height="46" rx="11" fill="none" stroke="rgba(255,255,255,0.08)" />
      <rect x="9" y="27" width="10" height="10" rx="2.5" fill="#b7d7a8" opacity="0.55" />
      <rect x="19" y="27" width="10" height="10" rx="2.5" fill="#b7d7a8" opacity="0.8" />
      <rect x="19" y="17" width="10" height="10" rx="2.5" fill="#b7d7a8" />
      <rect x="29" y="9" width="10" height="10" rx="2.5" fill="#d8b77a" />
    </svg>
  );
}
