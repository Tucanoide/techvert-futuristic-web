export default function Verticals() {
  const verticals = [
    {
      title: "Desarrollo Web",
      description: "Creamos experiencias digitales inmersivas y escalables utilizando las tecnologías más avanzadas del mercado.",
      icon: "🌐"
    },
    {
      title: "Arquitectura de Datos",
      description: "Transformamos información bruta en conocimiento accionable mediante pipelines de datos inteligentes y análisis predictivo.",
      icon: "📊"
    },
    {
      title: "Call Center 4.0",
      description: "Optimización continua y atención al cliente potenciada por IA para maximizar la conversión y satisfacción.",
      icon: "🎧"
    }
  ];

  return (
    <section id="servicios">
      <h2 className="neon-text" style={{ textAlign: 'center', marginBottom: '60px' }}>Verticales de Negocio</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px'
      }}>
        {verticals.map((v, i) => (
          <div key={i} className="glass-morphism" style={{
            padding: '40px',
            borderRadius: '8px',
            transition: 'transform 0.3s ease',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>{v.icon}</div>
            <h3 style={{ marginBottom: '15px' }}>{v.title}</h3>
            <p style={{ opacity: 0.7, lineHeight: 1.6 }}>{v.description}</p>
            <div style={{
              marginTop: '30px',
              height: '2px',
              width: '50px',
              background: 'var(--accent-cyan)'
            }}></div>
          </div>
        ))}
      </div>
    </section>
  );
}
