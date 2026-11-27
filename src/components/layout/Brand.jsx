import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import hobbifyLogo from '../../assets/images/hobbify-logo.png';

export default function Brand() {
  return (
    <Link to={ROUTES.HOME} className="brand" aria-label="Hobbify, inicio" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <img src={hobbifyLogo} alt="Hobbify" className="brand__logo" style={{ height: '32px', width: 'auto', display: 'block' }} />
      <span style={{ fontWeight: 700, fontSize: '1.2rem', lineHeight: 1 }}>Hobbify</span>
    </Link>
  );
}
