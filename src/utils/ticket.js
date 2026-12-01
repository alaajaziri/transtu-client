import { fmtLong, fmtTime } from './format';

/**
 * Contenu du QR.
 * Cas normal : le serveur fournit un texte SIGNÉ (r.qr = "TRANSTU1.TR-XXXXXX.signature")
 * que le chauffeur peut vérifier. On l'affiche tel quel, sans le modifier.
 * Repli (backend sans QR signé) : JSON avec les données réelles de la réservation —
 * non vérifiable par le serveur, utile seulement pour l'affichage.
 */
export function buildQrPayload(r) {
  if (r.qr) return r.qr;
  return JSON.stringify({
    app: 'TRANSTU',
    reservation: String(r.number),
    id: String(r.id),
    trip: r.tripId != null ? String(r.tripId) : undefined,
    seat: r.seat != null ? String(r.seat) : undefined,
    from: r.trip.from || undefined,
    to: r.trip.to || undefined,
    departure: r.trip.departureAt ? r.trip.departureAt.toISOString() : undefined,
  });
}

export async function downloadTicketPng(r, qrUrl) {
  await document.fonts?.ready;
  const W = 1100, H = 460;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const rr = (x, y, w, h, rad) => { g.beginPath(); g.roundRect(x, y, w, h, rad); };
  const font = (w, s) => `${w} ${s}px "Bricolage Grotesque", "Instrument Sans", Arial, sans-serif`;

  // Même habillage "billet de cirque" qu'à l'écran
  g.fillStyle = '#efe4cf'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#ecd6ae'; rr(20, 20, 1060, 420, 18); g.fill();
  g.save(); rr(34, 34, 692, 392, 10); g.clip();
  g.fillStyle = '#fbe7bd'; g.fillRect(34, 34, 692, 392);
  g.fillStyle = '#2f6c8c';
  for (let a = 0; a < 360; a += 15) {
    g.beginPath(); g.moveTo(380, 200);
    g.arc(380, 200, 700, (a * Math.PI) / 180, ((a + 7) * Math.PI) / 180); g.fill();
  }
  g.restore();
  g.fillStyle = '#fbf0d5'; rr(50, 46, 660, 368, 12); g.fill();

  g.fillStyle = '#a81f1a'; g.textBaseline = 'alphabetic';
  g.font = '400 22px "Rye", serif'; g.fillText('TRANSTU · BILLET NUMÉRIQUE', 56, 90);
  g.fillStyle = '#1b1a2e';

  g.font = font(800, 54); g.fillText((r.trip.from || 'Départ').slice(0, 16), 56, 190);
  g.font = font(600, 28); g.globalAlpha = 0.7; g.fillText('vers', 56, 232); g.globalAlpha = 1;
  g.font = font(800, 54); g.fillText((r.trip.to || 'Destination').slice(0, 16), 56, 292);

  g.font = font(600, 22);
  g.fillText(`${fmtLong(r.trip.departureAt)} · ${fmtTime(r.trip.departureAt)}`, 56, 342);
  g.font = font(700, 26); g.fillText(`Siège ${r.seat ?? '—'}`, 56, 392);
  g.font = font(500, 20); g.globalAlpha = 0.8;
  g.fillText(`N° ${r.number}${r.passenger ? ` · ${r.passenger}` : ''}`.slice(0, 48), 190, 392); g.globalAlpha = 1;

  g.setLineDash([2, 14]); g.lineCap = 'round'; g.strokeStyle = '#fbf4e4'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(740, 40); g.lineTo(740, 420); g.stroke(); g.setLineDash([]);

  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = qrUrl; });
  g.drawImage(img, 780, 70, 260, 260);
  g.fillStyle = '#0b2238'; g.textAlign = 'center'; g.font = '700 20px monospace';
  g.fillText(String(r.number).slice(0, 22), 910, 372);
  g.font = font(500, 16); g.fillStyle = '#5d6882'; g.fillText('Présentez ce code à bord', 910, 402);

  const a = document.createElement('a');
  a.download = `billet-transtu-${r.number}.png`;
  a.href = c.toDataURL('image/png');
  a.click();
}
