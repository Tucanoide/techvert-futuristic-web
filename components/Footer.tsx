export default function Footer() {
  return (
    <footer className="glass-morphism" style={{
      padding: '60px 20px',
      marginTop: '100px',
      borderTop: '1px solid var(--glass-border)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '40px'
      }}>
        <div>
          <div className="hero-font" style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px' }}>
            <span className="neon-text">TECH</span>VERT
          </div>
          <p style={{ opacity: 0.5, fontSize: '0.9rem', lineHeight: 1.6 }}>
            Liderando la vanguardia tecnológica desde el corazón de la red.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: '20px', fontSize: '0.9rem' }}>SISTEMAS</h4>
          <ul style={{ listStyle: 'none', opacity: 0.6, fontSize: '0.9rem', display: 'grid', gap: '10px' }}>
            <li>Web Core</li>
            <li>Data Engine</li>
            <li>Call Matrix</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '20px', fontSize: '0.9rem' }}>ESTACIÓN</h4>
          <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>Buenos Aires, ARG</p>
          <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>contacto@techvert.com</p>
        </div>
      </div>
      <div style={{
        maxWidth: '1200px',
        margin: '60px auto 0',
        paddingTop: '30px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center',
        opacity: 0.3,
        fontSize: '0.8rem'
      }}>
        © 2026 TECHVERT SYSTEMS. TODOS LOS DERECHOS RESERVADOS. [SISTEMA OPERATIVO OK]
      </div>
    </footer>
  );
}
