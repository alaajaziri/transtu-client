import Chair from './collage/Chair';

function Seat({ n, occupied, selected, current, onSelect }) {
  if (!n) return <span className="seat-gap" />;
  const isCur = current != null && String(current) === n;
  const isOcc = occupied.has(n) && !isCur;
  const isSel = selected === n;
  const state = isSel ? 'sélectionné' : isCur ? 'votre siège actuel' : isOcc ? 'occupé' : 'libre';
  return (
    <button type="button" disabled={isOcc} aria-pressed={isSel} aria-label={`Siège ${n}, ${state}`}
      className={`chair${isOcc ? ' is-occ' : ''}${isSel ? ' is-sel' : ''}${isCur ? ' is-cur' : ''}`}
      onClick={() => onSelect(n)}>
      <Chair label={n} />
    </button>
  );
}

/** Plan du bus : 2 + couloir + 2. Les numéros vont de 1 à `total`. */
export default function SeatMap({ total, occupied = [], selected, onSelect, current }) {
  const occ = new Set(occupied.map(String));
  const seats = Array.from({ length: total }, (_, i) => String(i + 1));
  const rows = [];
  for (let i = 0; i < seats.length; i += 4) rows.push(seats.slice(i, i + 4));
  const props = { occupied: occ, selected, current, onSelect };

  return (
    <div className="coach" role="group" aria-label="Plan des sièges">
      <i className="coach-mirror left" /><i className="coach-mirror right" />
      <i className="coach-wheel front left" /><i className="coach-wheel front right" />
      <i className="coach-wheel rear left" /><i className="coach-wheel rear right" />

      <div className="coach-nose" aria-hidden="true">
        <span className="coach-sign">TRANSTU</span>
        <div className="coach-windscreen" />
        <i className="coach-light left" /><i className="coach-light right" />
      </div>

      <div className="coach-cabin">
        <div className="coach-front">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="5" />
            <circle cx="20" cy="20" r="4" fill="currentColor" />
            <path d="M20 20V36M20 20L6 15M20 20l14-5" stroke="currentColor" strokeWidth="3" />
          </svg>
          <span>Avant</span>
          <span className="coach-door">Porte</span>
        </div>
        {rows.map((r, i) => (
          <div className="coach-row" key={i}>
            <Seat n={r[0]} {...props} /><Seat n={r[1]} {...props} />
            <span className="coach-aisle" />
            <Seat n={r[2]} {...props} /><Seat n={r[3]} {...props} />
          </div>
        ))}
      </div>

      <div className="coach-rear" aria-hidden="true">
        <i /><span>216 TUN 2026</span><i />
      </div>
    </div>
  );
}
