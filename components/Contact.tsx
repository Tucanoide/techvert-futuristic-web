export default function Contact() {
  return (
    <section id="contacto" style={{ maxWidth: '800px' }}>
      <div className="glass-morphism" style={{ padding: '60px', borderRadius: '12px' }}>
        <h2 className="neon-text" style={{ marginBottom: '30px', textAlign: 'center' }}>Proyecto en Mente?</h2>
        <form style={{ display: 'grid', gap: '20px' }}>
          <div style={{ display: 'grid', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', opacity: 0.6 }}>IDENTIFICACIÓN</label>
            <input type="text" placeholder="Tu nombre" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--glass-border)',
              padding: '12px',
              color: '#fff',
              outline: 'none'
            }} />
          </div>
          <div style={{ display: 'grid', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', opacity: 0.6 }}>PROTOCOLO DE CONTACTO (EMAIL)</label>
            <input type="email" placeholder="email@dominio.com" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--glass-border)',
              padding: '12px',
              color: '#fff',
              outline: 'none'
            }} />
          </div>
          <div style={{ display: 'grid', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', opacity: 0.6 }}>TRANSMISIÓN DE DATOS (MENSAJE)</label>
            <textarea placeholder="Cuéntanos sobre tu proyecto..." rows={5} style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--glass-border)',
              padding: '12px',
              color: '#fff',
              outline: 'none',
              resize: 'none'
            }}></textarea>
          </div>
          <button className="neon-border" style={{
            background: 'var(--accent-cyan)',
            color: '#000',
            fontWeight: 'bold',
            padding: '15px',
            border: 'none',
            cursor: 'pointer',
            marginTop: '10px'
          }}>
            ENVIAR TRANSMISIÓN
          </button>
        </form>
      </div>
    </section>
  );
}
