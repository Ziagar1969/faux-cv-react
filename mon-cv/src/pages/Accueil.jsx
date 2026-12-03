import '../assets/CSS/Home.css';
import photo_profil from "../assets/images/profil/photo_profil.jpg";

function Home() {
  return (
    <div> {/* Div dont la fonction est 'main' */}
      {/* Section 1 : Hero avec image de fond, titres et bouton interactif */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="display-3 fw-bold">Jane Doe</h1>
          <h2>Ingénieure Web et Créatrice d'applications</h2>
          <a href="#about" className="btn btn-primary btn-lg px-4 shadow">
            En savoir plus
          </a>
        </div>
      </section>

      {/* Section 2 : À propos */}
      <section id="about" className="about-section container py-5 text-start">
        <div className="row align-items-start mt-4">

          {/* Colonne Gauche : Photo de profil */}
          <div className="col-md-4 mb-4 text-center">
            <img
              src={photo_profil} alt="Jane Doe_ profil" className="img-fluid rounded-4 shadow-lg border border-4" />
          </div>

          {/* Colonne Droite : Texte et Compétences */}
          <div className="col-md-8">
            <h2>À propos de moi</h2>
            <p>
              Bienvenue sur mon portfolio. Passionnée par les technologies du web et la création d'interfaces intuitives,
              j'ai conçu ce site pour présenter mon parcours, mes compétences ainsi que mes projets récents.
            </p>
            <p>
              Curieuse, rigoureuse et toujours en quête d'apprentissage, je conçois des solutions modernes et adaptées aux besoins des utilisateurs.
            </p>

            {/* COMPÉTENCES */}

            <div className="mb-4"> {/* Compétence 1 Figma */}
              {/* Titre et pourcentage */}
              <div className="mt-4 mb-1 d-flex justify-content-between">
                <span className="fw-semibold">Figma / Design UI</span>
                <span className="text-muted">95%</span>
              </div>

              {/* Barre de progression */}
              <div className="progress" style={{ height: '12px' }}>
                <div
                  className="progress-bar bg-success"
                  role="progressbar"
                  style={{ width: '95%' }}
                  aria-valuenow="95"
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div> {/* Fin barre de progression Figma*/}
            </div> {/* Fin compétence 1 Figma */}

            {/* Compétence 2 : HTML5 / CSS3 */}
            <div className="mb-4">
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold">HTML5 / CSS3</span>
                <span className="text-muted">85%</span>
              </div>
              {/* Barre de progression */}
              <div className="progress" style={{ height: '12px' }}>
                <div
                  className="progress-bar bg-primary"
                  role="progressbar"
                  style={{ width: '85%' }}
                  aria-valuenow="85"
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>{/* Fin barre de progression HTML5/CSS3 */}
            </div>{/* Fin compétence 2 HTML5/CSS3 */}

            {/* Compétence 3 : Bootstrap 5 */}
            <div className="mb-4">
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold">Bootstrap 5</span>
                <span className="text-muted">80%</span>
              </div>
              <div className="progress" style={{ height: '12px' }}>
                {/* Barre de progression */}
                <div className="progress-bar bg-info text-dark"
                  role="progressbar"
                  style={{ width: '80%' }}
                  aria-valuenow="80"
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div> {/* Fin barre Bootstrap */}
            </div>{/* Fin compétence 3 */}


          </div> {/* Fin de la col-md-8 */}
        </div> {/* Fin de la row */}
      </section>

    </div>
  );
}

export default Home;
