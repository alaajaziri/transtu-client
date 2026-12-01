import Sticker from './Sticker';

/**
 * Fond "carte routière" en papier collé (dessin original, purement décoratif :
 * ce n'est pas une carte géographique réelle). Les noms sont ceux du trajet.
 */
export default function RouteMap({ from, to }) {
  return (
    <div className="route-map" aria-hidden="true">
      <svg viewBox="0 0 700 900" preserveAspectRatio="none" focusable="false">
        {/* mer, parcs */}
        <path className="rm-sea" d="M700 0H540l22 60-30 55 48 70-14 80 56 66-18 90 40 74 56 30z" />
        <path className="rm-foam" d="M540 0l22 60-30 55 48 70-14 80 56 66-18 90 40 74 56 30" />
        <path className="rm-park" d="M0 90l96-22 52 48-20 74-84 26L0 190z" />
        <path className="rm-park" d="M40 640l110-30 40 66-56 92-104-18z" />
        <path className="rm-park" d="M500 760l92-34 60 52-34 80-100-6z" />
        {/* routes secondaires */}
        <path className="rm-road" d="M0 270C130 250 190 330 330 300S540 190 700 230M110 0c-10 150 90 230 60 390S40 640 90 900M0 560c160 30 250-50 390 0s190 40 310-20M450 900c-40-130 80-210 60-330S420 380 480 250 520 60 480 0" />
        {/* trajet : du départ à la destination, en passant sous le car */}
        <path className="rm-route-base" d="M105 330C250 330 300 420 350 500S450 690 595 690" />
        <path className="rm-route" d="M105 330C250 330 300 420 350 500S450 690 595 690" />
      </svg>

      <div className="rm-stop rm-from">
        <Sticker name="pin" size={58} tilt={-7} />
        <span><small>Départ</small>{from || 'Départ'}</span>
      </div>
      <div className="rm-stop rm-to">
        <Sticker name="pin" size={58} tilt={8} />
        <span><small>Arrivée</small>{to || 'Destination'}</span>
      </div>
    </div>
  );
}
