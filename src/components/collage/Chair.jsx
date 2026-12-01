/**
 * Fauteuil de car vu de face, façon autocollant (dessin original).
 * Les couleurs viennent des variables CSS --c / --c-dark / --c-light (voir seats.css).
 */
const OUTLINE = 'M17 4h30q9 0 9 10v26h2q5 0 5 5v14q0 4-4 5v6q0 3-4 3h-6q-3 0-3-3v-2H18v2q0 3-3 3H9q-4 0-4-3v-6q-4-1-4-5V45q0-5 5-5h2V14Q8 4 17 4z';

export default function Chair({ label }) {
  return (
    <svg className="chair-art" viewBox="-4 0 72 78" aria-hidden="true" focusable="false">
      {/* contour blanc d'autocollant */}
      <path d={OUTLINE} className="ch-sticker" />
      {/* pieds */}
      <path d="M12 62h8v10h-8zM44 62h8v10h-8z" className="ch-leg" />
      {/* dossier */}
      <path d="M17 6h30q7 0 7 8v36H10V14q0-8 7-8z" className="ch-main" />
      <path d="M10 18q8 2 8 12v20h-8zM54 18q-8 2-8 12v20h8z" className="ch-dark" />
      {/* appui-tête */}
      <rect x="19" y="8" width="26" height="14" rx="6" className="ch-light" />
      <path d="M23 12h18" className="ch-stitch" />
      <path d="M18 27v20M46 27v20" className="ch-stitch" />
      {/* assise */}
      <path d="M11 47h42q4 0 4 5v6H7v-6q0-5 4-5z" className="ch-light" />
      <path d="M7 58h50v5q0 3-3 3H10q-3 0-3-3z" className="ch-dark" />
      {/* accoudoirs */}
      <rect x="3" y="42" width="9" height="24" rx="4" className="ch-arm" />
      <rect x="52" y="42" width="9" height="24" rx="4" className="ch-arm" />
      {label != null && <text x="32" y="42" className="ch-num">{label}</text>}
    </svg>
  );
}
