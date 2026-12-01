/**
 * Titre en lettres découpées dans du papier.
 * Le texte réel reste lisible par les lecteurs d'écran ; les tuiles sont décoratives.
 */
const VARIANTS = 8;

export default function Ransom({ text, size = 'md', className = '' }) {
  let n = 0;
  return (
    <span className={`ransom ransom-${size} ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="ransom-words">
        {text.split(/\s+/).filter(Boolean).map((word, w) => (
          <span className="ransom-word" key={w}>
            {Array.from(word).map((ch, i) => {
              const v = (n++ * 3 + w) % VARIANTS;
              return <span className={`rl rl-${v}`} key={i}><span>{ch}</span></span>;
            })}
          </span>
        ))}
      </span>
    </span>
  );
}
