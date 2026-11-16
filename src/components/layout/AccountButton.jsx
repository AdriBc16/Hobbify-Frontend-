import { Link } from 'react-router-dom';

export default function AccountButton({ name, to }) {
  return (
    <Link to={to} className="account">
      <b className="account__avatar">{name.charAt(0)}</b>
      <span>
        {name}
        <small>Cuenta de demostración</small>
      </span>
    </Link>
  );
}
