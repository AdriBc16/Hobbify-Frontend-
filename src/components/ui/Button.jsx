import { Link } from 'react-router-dom';
import './Button.css';

/**
 * variant: 'primary' | 'secondary' | 'yellow' | 'link'
 * Si recibe `to`, se renderiza como enlace de React Router.
 */
export default function Button({ variant = 'primary', to, className = '', type = 'button', ...props }) {
  const classes = `btn btn--${variant} ${className}`.trim();
  if (to) return <Link to={to} className={classes} {...props} />;
  return <button type={type} className={classes} {...props} />;
}
