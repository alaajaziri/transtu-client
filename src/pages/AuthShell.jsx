import Ransom from '../components/collage/Ransom';
import Sticker from '../components/collage/Sticker';
import Logo from '../components/Logo';

export default function AuthShell({ title, subtitle, children, aside }) {
  return (
    <div className="auth">
      <aside className="auth-brand">
        <div className="auth-stickers">
          <Sticker name="suitcase" size={110} tilt={-10} />
          <Sticker name="bus" size={140} tilt={6} />
          <Sticker name="clock" size={100} tilt={12} />
        </div>
        <div className="auth-brand-in">
          <Logo size={52} light />
          <p className="eyebrow light">TRANSTU</p>
          <h2>{aside?.title || 'Voyagez sans attendre.'}</h2>
          <p>{aside?.text || 'Réservez votre siège, gardez votre billet dans votre poche.'}</p>
        </div>
      </aside>
      <section className="auth-form">
        <div className="auth-card">
          <h1><Ransom size="sm" text={title} /></h1>
          <p className="muted">{subtitle}</p>
          {children}
        </div>
      </section>
    </div>
  );
}
