/** Behance mark ("Bē" on a rounded square), sized to the text around it. Decorative: the link text says "Behance". */
export default function BehanceIcon({ size = "1.15em" }) {
  return (
    <svg className="behance-icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="6" fill="#1769ff" />
      <text x="12" y="16.6" textAnchor="middle" fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="-0.4">
        Bē
      </text>
    </svg>
  );
}
