import { Link } from 'react-router-dom';
import Sticker from './collage/Sticker';
import { fmtDay, fmtPrice, fmtTime } from '../utils/format';

const STICKERS = ['bus', 'suitcase', 'clock'];

export default function TripCard({ trip }) {
  const past = trip.departureAt && trip.departureAt < new Date();
  const full = trip.available === 0;
  const ratio = trip.total && trip.available != null ? Math.max(0, Math.min(1, trip.available / trip.total)) : null;
  const sticker = STICKERS[(Number(trip.id) || 0) % STICKERS.length];

  return (
    <article className="tp">
      <i className="tp-tape" aria-hidden="true" />
      <Sticker name={sticker} size={62} tilt={9} className="tp-sticker" />

      <div className="tp-paper">
        <div className="tp-head">
          {trip.line ? <span className="tp-line">{trip.line}</span> : <span />}
          <span className="tp-date">{fmtDay(trip.departureAt)}</span>
        </div>

        <div className="tp-route">
          <div><strong>{fmtTime(trip.departureAt)}</strong><span>{trip.from || 'Départ'}</span></div>
          <div className="tp-road" aria-hidden="true">
            <i />
            <svg className="tp-bus" viewBox="0 0 34 22" width="34" height="22">
              <rect x="1" y="1" width="32" height="16" rx="5" />
              <path d="M5 5h6v5H5zM14 5h6v5h-6zM23 5h6v5h-6z" />
              <circle cx="9" cy="18" r="3.4" /><circle cx="25" cy="18" r="3.4" />
            </svg>
            <i />
          </div>
          <div className="end"><strong>{fmtTime(trip.arrivalAt)}</strong><span>{trip.to || 'Destination'}</span></div>
        </div>

        <div className="tp-foot">
          <div className="tp-meta">
            <b className="tp-price">{fmtPrice(trip.price)}</b>
            <span>
              {trip.available != null ? (full ? 'Complet' : `${trip.available} place${trip.available > 1 ? 's' : ''} libre${trip.available > 1 ? 's' : ''}`) : 'Places : voir à la réservation'}
            </span>
            {ratio != null && <div className="tp-meter"><i style={{ width: `${ratio * 100}%` }} /></div>}
          </div>
          {past || full ? (
            <span className="tp-stamp">{past ? 'Départ passé' : 'Complet'}</span>
          ) : (
            <Link className="btn btn-primary" to={`/trips/${trip.id}/book`}>Réserver</Link>
          )}
        </div>
      </div>
    </article>
  );
}
