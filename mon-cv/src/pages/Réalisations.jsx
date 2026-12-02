import figma2 from "../assets/images/figma2.png";
import freshfood from "../assets/images/portfolio/freshfood.jpg";
import restjaponais from "../assets/images/portfolio/restjaponais.jpg";


const projets = [   /* Tableau de données */
    {
        id: 1,
        image: figma2,
        title: "ProBeats avec Figma",
        description: "Conception complète de l'interface utilisateur et du parcours client pour une marque d'équipement audio.",
        tech: "Maquette réalisée avec Figma",
        link: "https://github.com/Ziagar1969/ProBeats-Figma/blob/main/Maquette%20-%20ProBeats%20(1).fig"

    },
    {
        id: 2,
        image: freshfood,
        title: "Fresh Food",
        description: "Création d'un site e-commerce de vente de produits frais et locaux en circuit court.",
        tech: "Site réalisé avec PHP et MySQL",
        link:"#"
    },

    {
        id: 3,
        image: restjaponais,
        title: "Restaurant Akira",
        description: "Réalisation d'un site vitrine moderne avec réservation en ligne pour un restaurant japonais.",
        tech: "Site réalisé avec WordPress",
        link: "#"

    }





];

function Realisations() {
    return (
        <>
            <div className="text-center my-5"> {/* Titre-Intro */}
                <h1 className="text-uppercase fw-bold">Mes dernières réalisations</h1>
                <p className="text-muted">Voici quelques-unes de mes  réalisations.</p>

                <div className="border-bottom border-primary border-4 w-25 mx-auto mt-3"></div> {/* bordure bleu */}

            </div> {/* Fin Titre-Intro */}

            <div className="container mb-5"> {/* conteneur avec margin-bottom n.5 */}
                <div className="row g-4 "> {/* ligne avec gouttière n. 4 */}



                    {projets.map((projet) => (
                        <div key={projet.id} className="col-md-6 col-lg-4">
                            {/* key = article correspondant à chaque id */}
                           <article className="card h-100 text-center border-0 shadow">
    <img
        src={projet.image}
        className="card-img-top rounded-top"
        alt={projet.title}
    />
    <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title fw-bold">{projet.title}</h5>
        <p className="card-text text-muted">{projet.description}</p>

<a 
    href={projet.link} 
    target={projet.link !== "#" ? "_blank" : undefined}
    rel={projet.link !== "#" ? "noreferrer" : undefined}
    className="btn btn-outline-primary mt-auto align-self-center"
>
    Voir le projet
</a>

    </div> {/* fin card-body */}

    <div className="card-footer text-muted">
        <small>{projet.tech}</small>
    </div> {/* fin card-footer */}
</article>

                        </div> /* fin key */



                    ))}

                </div> {/* fin row */}
            </div> {/* fin container */}

        </>
    )
}
export default Realisations; 