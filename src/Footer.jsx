import './Footer.css';

export function Footer() {
  return (
    <footer className="fondo footer-contenedor">
      <div className="footer-tarjeta">
        <h3 className="footer-marca">🎄 JAngelBlue 🎄</h3>
        <p className="footer-autor">Desarrollado por <strong>Jhon Angel Quispe Quispe</strong></p>
        <p className="footer-correo">
          ✉️ <a href="mailto:jhonblue.geminis@gmail.com">jhonblue.geminis@gmail.com</a>
        </p>
        <span className="footer-copy">© 2026 • Todos los derechos reservados • Feliz Navidad</span>
      </div>
    </footer>
  );
}

export default Footer;