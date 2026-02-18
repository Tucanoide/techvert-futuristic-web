import Link from 'next/link';

export default function Header() {
  return (
    <header className="glass-morphism" style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      padding: '20px 0'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        <div className="hero-font" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          <span className="neon-text">TECH</span>VERT
        </div>
        <nav style={{ display: 'flex', gap: '30px' }}>
          <Link href="#inicio" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem', opacity: 0.8 }}>INICIO</Link>
          <Link href="#servicios" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem', opacity: 0.8 }}>SERVICIOS</Link>
          <Link href="#contacto" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem', opacity: 0.8 }}>CONTACTO</Link>
        </nav>
        <div className="neon-border" style={{
          padding: '8px 20px',
          fontSize: '0.8rem',
          cursor: 'pointer',
          borderRadius: '4px'
        }}>
          ESTABLECER CONEXIÓN
        </div>
      </div>
    </header>
  );
}
