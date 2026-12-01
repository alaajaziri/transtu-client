import { useId } from 'react';

/** Autocollants originaux dessinés en SVG (trame de points + contour découpé). */
const ART = {
  bus: (f) => (
    <>
      <rect x="8" y="22" width="84" height="52" rx="12" fill={f} />
      <path d="M16 32h18v18H16zM39 32h18v18H39zM62 32h22v18H62z" fill="#f1e6d2" />
      <path d="M8 58h84" stroke="#f6ab1c" strokeWidth="5" />
      <circle cx="27" cy="76" r="10" fill="#17151c" stroke="#f1e6d2" strokeWidth="4" />
      <circle cx="73" cy="76" r="10" fill="#17151c" stroke="#f1e6d2" strokeWidth="4" />
    </>
  ),
  magnifier: (f) => (
    <>
      <path d="M61 61l27 27" stroke="#17151c" strokeWidth="13" strokeLinecap="round" />
      <circle cx="41" cy="41" r="31" fill="#17151c" />
      <circle cx="41" cy="41" r="22" fill="#f1e6d2" />
      <circle cx="41" cy="41" r="22" fill={f} opacity=".35" />
    </>
  ),
  megaphone: (f) => (
    <>
      <path d="M12 40h18l46-24v62L30 56H12z" fill={f} />
      <ellipse cx="76" cy="47" rx="10" ry="31" fill="#e4391f" />
      <path d="M24 56l8 30h13l-7-29" fill="#17151c" />
      <path d="M90 28l8-6M92 47h8M90 66l8 6" stroke="#f6ab1c" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  clock: (f) => (
    <>
      <path d="M18 24l12-14M82 24L70 10" stroke="#17151c" strokeWidth="10" strokeLinecap="round" />
      <circle cx="50" cy="55" r="38" fill={f} />
      <circle cx="50" cy="55" r="29" fill="#f1e6d2" />
      <path d="M50 55V34M50 55l17 9" stroke="#17151c" strokeWidth="5" strokeLinecap="round" />
      <path d="M50 29v5M50 76v5M24 55h5M71 55h5" stroke="#17151c" strokeWidth="3" />
    </>
  ),
  pin: () => (
    <>
      <path d="M50 94S19 60 19 38a31 31 0 0 1 62 0c0 22-31 56-31 56z" fill="#e4391f" />
      <circle cx="50" cy="38" r="12" fill="#f1e6d2" />
    </>
  ),
  suitcase: (f) => (
    <>
      <path d="M36 28V16h28v12" fill="none" stroke="#17151c" strokeWidth="8" />
      <rect x="10" y="28" width="80" height="60" rx="9" fill={f} />
      <path d="M28 28v60M72 28v60" stroke="#f1e6d2" strokeWidth="5" />
      <circle cx="50" cy="56" r="12" fill="#f6ab1c" />
    </>
  ),
};

export default function Sticker({ name, size = 90, tilt = 0, className = '' }) {
  const id = `ht${useId().replace(/:/g, '')}`;
  return (
    <svg
      className={`sticker ${className}`} viewBox="-4 -4 108 108" width={size} height={size}
      style={{ '--tilt': `${tilt}deg` }} aria-hidden="true" focusable="false"
    >
      <defs>
        <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="#17151c" />
          <circle cx="2.5" cy="2.5" r="1.15" fill="#f1e6d2" />
        </pattern>
      </defs>
      {ART[name](`url(#${id})`)}
    </svg>
  );
}
