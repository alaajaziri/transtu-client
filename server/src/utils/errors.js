export class HttpError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}
export const badRequest = (m, extra) => new HttpError(400, m, extra);
export const unauthorized = (m = 'Authentification requise.') => new HttpError(401, m);
export const forbidden = (m = 'Accès refusé.') => new HttpError(403, m);
export const notFound = (m = 'Introuvable.') => new HttpError(404, m);
export const conflict = (m) => new HttpError(409, m);

/** Enveloppe les handlers async (Express 4 ne capte pas les rejets). */
export const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export function errorHandler(err, _req, res, _next) {
  if (err instanceof HttpError) return res.status(err.status).json({ message: err.message, ...err.extra });
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ message: 'JSON invalide.' });
  if (err?.code === '23505') {
    const messages = {
      users_email_key: 'Un compte existe déjà avec cet e-mail.',
      reservations_active_seat_unique: 'Ce siège est déjà réservé. Choisissez-en un autre.',
      reservations_active_user_trip_unique: 'Vous avez déjà une réservation sur ce trajet.',
      reservations_number_key: 'Ce numéro de réservation existe déjà.',
    };
    return res.status(409).json({ message: messages[err.constraint] || 'Cette donnée existe déjà.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Erreur interne du serveur.' });
}
