import './App.css'
import Bouquet from './components/Bouquet/Bouquet'

const reasons: string[] = [
  'Porque sin tí mis días, no son buenos, solo días.',
  'Porque tu risa y tu sonrisa tienen algo que me llenan de paz y me alegran al mismo tiempo, ya no quisiera vivir sin ellas.',
  'Porque aunque todo lo que hagamos sea ver series y pelear, no siento que me canse en ningún momento, cada momento es especial si estoy contigo.',
  'Porque eres una persona genial, inteligente, divertida y sobretodo gorda.',
]

function App() {
  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <div className="logo">🌻 Para la gordita más bonita</div>

          <div className="nav-links">
            <a href="#mensaje">Disculpa</a>
            <a href="#razones">Motivos</a>
            <a href="#final">Despedida</a>
          </div>
        </nav>

        <div className="hero-content">

          <h1>Hoy no pude comprarte flores amarillas...</h1>

          <p>
            ...pero eso no me detuvo para hacer este detalle solo para ti, con todo mi amor.
          </p>

          <Bouquet />

          <a href="#mensaje" className="btn-primary">
            Lo siento mi amor
          </a>
        </div>
      </header>

      <section id="mensaje" className="section card message-section">
        <h2>Cuche</h2>

        <p>
          Mi amor, hoy quería darte flores amarillas, pero aunque no pude
          comprartelas y enviartelas o peor aún entregártelas en persona, no quería dejar pasar la
          oportunidad de recordarte lo mucho que significas para mí.
        </p>

        <p>
          Así que te hice esto, una pequeña página {"(Sé que ya aburro)"} que intenta transmitirte un pedacito
          de lo mucho que siento por ti. No reemplaza unas flores reales, claro,
          pero espero te guste.
        </p>

        <p className="highlight">
          Y mientras no te pueda comprar las flores amarillas, aquí tienes unas digitales,
          hechas con todo mi corazón. 🌻💛
        </p>
      </section>

      <section id="razones" className="section">
        <h2>Algunos motivos por los que te odio</h2>

        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <span className="reason-number">0{index + 1}</span>
              <p>{reason}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section card quote-section">
        <h2>Nunca olvides</h2>
        <blockquote>
          Amor sé que la distancia es díficil, sobretodo cuando se pela tanto como nosotros, pero Ada, yo te amo con mi vida, y sé que no pude enviarte tus flores, pero creeme que si pudiera, te enviaría un millón de flores amarillas, y aunque no pueda, siempre te las estaré enviando en mi corazón, porque tú eres la flor más bonita de todas, un lirio, para mi delirio. Te amo mucho mi amor, y sé que seremos eternos.
        </blockquote>
      </section>

      <section id="final" className="section final-section">
        <div className="final-card">
          <h2>Te amo de aquí a Granada cuche💛</h2>

          <p>
            Gracias por existir, por ser tú {"(gorda)"}, y por hacer mi vida más bonita.
          </p>

          <p>
            Prometo que estas flores amarillas no quedan solo aquí, están pendientes.
          </p>

          <div className="signature">Con amor, de tu doctor 💉</div>
        </div>
      </section>
    </div>
  )
}

export default App