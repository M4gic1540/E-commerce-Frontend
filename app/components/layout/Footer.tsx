import { Link } from 'react-router';
import { socialMediaLinks } from '../../data/SocialMedia';

const navigation = {
  tienda: [
    { label: 'Todos los Productos', href: '/products' },
    { label: 'Categorías', href: '/products' },
    { label: 'Ofertas', href: '/products' },
  ],
  cuenta: [
    { label: 'Mi Cuenta', href: '/account' },
    { label: 'Mis Pedidos', href: '/account' },
    { label: 'Iniciar Sesión', href: '/login' },
    { label: 'Registrarse', href: '/register' },
  ],
  ayuda: [
    { label: 'Envíos y Entregas', href: '#' },
    { label: 'Devoluciones', href: '#' },
    { label: 'Preguntas Frecuentes', href: '#' },
    { label: 'Contacto', href: '#' },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer">
      <div id="footer-inner">

        {/* Main grid */}
        <div id="footer-grid">

          {/* Brand */}
          <div id="footer-brand">
            <Link to="/" id="footer-logo">
              🛒 ShopHub S.A
            </Link>
            <p id="footer-desc">
              Tu destino de compras favorito. Calidad, precio y envío rápido en miles de productos.
            </p>
            {/* Social icons */}
            <div id="footer-social">
              {socialMediaLinks.map(({ name, url, icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  id="footer-social-link"
                >
                  <img src={icon} alt={name} />
                </a>
              ))}
            </div>
          </div>

          {/* Tienda */}
          <div>
            <h3 id="footer-heading">Tienda</h3>
            <ul id="footer-list">
              {navigation.tienda.map(({ label, href }) => (
                <li key={label}>
                  <Link to={href} id="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mi Cuenta */}
          <div>
            <h3 id="footer-heading">Mi Cuenta</h3>
            <ul id="footer-list">
              {navigation.cuenta.map(({ label, href }) => (
                <li key={label}>
                  <Link to={href} id="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <h3 id="footer-heading">Ayuda</h3>
            <ul id="footer-list">
              {navigation.ayuda.map(({ label, href }) => (
                <li key={label}>
                  <Link to={href} id="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div id="footer-bottom">
          <p id="footer-copy">
            © {year} ShopHub S.A. Todos los derechos reservados.
          </p>
          <div id="footer-legal">
            <a href="#" id="footer-legal-link">Privacidad</a>
            <a href="#" id="footer-legal-link">Términos</a>
            <a href="#" id="footer-legal-link">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
