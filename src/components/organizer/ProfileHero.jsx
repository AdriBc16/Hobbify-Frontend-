import './ProfileHero.css';

export default function ProfileHero({ name, description, color, action }) {
  return (
    <div className="profile-hero" style={{ '--profile-color': color }}>
      <span className="eyebrow">Organizador · Santa Cruz</span>
      <h1>{name}</h1>
      <p>{description}</p>
      {action}
    </div>
  );
}
