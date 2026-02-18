export default function Hero() {
  return (
    <section id="inicio" style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)',
        filter: 'blur(60px)',
        opacity: 0.2,
        zIndex: -1
      }}></div>
      
      <h1 className="hero-font" style={{ fontSize: '4rem', marginBottom: '20px' }}>
        Forjando el <span className="gradient-text">Futuro</span> Digital
      </h1>
      <p style={{ maxWidth: '600px', fontSize: '1.1rem', opacity: 0.7, lineHeight: 1.6, marginBottom: '40px' }}>
        Soluciones integrales en Desarrollo Web, Ciencia de Datos y Call Center de Alto Rendimiento. 
        Potenciamos tu visión con tecnología de vanguardia.
      </p>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <button className="neon-border glass-morphism" style={{
          padding: '15px 40px',
          color: '#fff',
          cursor: 'pointer',
          borderRadius: '2px',
          letterSpacing: '2px'
        }}>
          INICIAR PROYECTO
        </button>
      </div>
    </section>
  );
}
