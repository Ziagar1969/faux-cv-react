import monfigma from '../assets/images/portfolio/monfigma.png';
import coder from '../assets/images/coder.jpg';
import bootstrap from '../assets/images/bootstrap.png'
import seo from '../assets/images/seo.jpg'
import screens from '../assets/images/screens.jpg'
import reactcomponents from '../assets/images/reactcomponents.png'



const articles = [   /* Tableau de données */
    {
        id: 1,
        title: "Maquetter avec Figma",
        category: "UI / UX Design",
        date: "1er novembre 2026",
        image: monfigma,
        excerpt: "Découvrez comment structurer vos idées et concevoir des maquettes interactives efficaces avant même d'écrire la première ligne de code.",
        content: "Se lancer directement dans le code sans maquette, c'est un peu comme monter un meuble suédois sans la notice : on finit toujours avec trois vis en trop et un bouton de menu qui dépasse à droite.\n\nAvec Figma, on pose d'abord les fondations visuelles (wireframes), on choisit une palette de couleurs cohérente et on vérifie que le contraste reste lisible avant même d'ouvrir VS Code. Résultat : on gagne des heures d'intégration et on évite de tout casser à chaque changement d'avis."

    },
    {
        id: 2,
        title: "Les bases du HTML5 / CSS3",
        category: "Intégration",
        date: "14 avril 2025",
        image: coder,
        excerpt: "Maîtrisez les balises sémantiques et les propriétés modernes de mise en page pour bâtir des interfaces web propres, accessibles et pérennes.",
        content: "Le HTML5 est le squelette de la page, et le CSS3 lui donne son allure. Utiliser les bonnes balises sémantiques (<header>, <main>, <article>, <footer>) n'est pas qu'une lubie de formateur : cela aide les moteurs de recherche à comprendre votre site et permet aux lecteurs d'écran de guider les personnes malvoyantes.\n\nCôté CSS, maîtriser Flexbox et Grid permet d'aligner des blocs sans s'arracher les cheveux (ni empiler des marges négatives hasardeuses). Une base propre, c'est la garantie d'un site solide sur tous les navigateurs."

    },

    {
        id: 3,
        title: "Débuter avec Bootstrap 5",
        category: "Bootstrap",
        date: "12 mai 2025",
        image: bootstrap,
        excerpt: "Gagnez un temps précieux dans l'intégration de vos projets grâce au système de grille responsive et aux composants prêts à l'emploi de Bootstrap",
        content: "Quand on découvre la grille en 12 colonnes de Bootstrap 5, on a l'impression d'avoir trouvé un raccourci magique. Plus besoin d'écrire 200 lignes de CSS pour obtenir trois cartes bien alignées ou une barre de navigation qui se transforme en menu burger sur téléphone.\n\nLe vrai secret pour bien l'utiliser ? Comprendre ce que chaque classe fait sous le capot (comme d-flex ou col-lg-4) plutôt que de les empiler au hasard. Et surtout, garder la main sur son propre style pour que son portfolio ne ressemble pas au clone de celui du voisin."

    },
    {
        id: 4,
        title: "Optimiser son SEO",
        category: "Référencement",
        date: "28 sept. 2024",
        image: seo,
        excerpt: "Améliorez la visibilité de votre portfolio sur les moteurs de recherche en soignant la hiérarchie des titres, les balises méta et les performances.",
        content: "Avoir le plus beau portfolio du monde ne sert pas à grand-chose si Google le range en page 42, juste après une recette de gratin de courgettes de 2009.\n\nLe référencement naturel (SEO) commence dès l'écriture du code : un seul titre <h1> par page, des balises <title> et meta description soignées, des attributs alt pertinents sur chaque image et des liens externes sécurisés. Des petits réflexes simples qui font toute la différence pour être visible auprès des recruteurs."

    },

    {
        id: 5,
        title: "Penser « Mobile First »",
        category: "Responsive",
        date: "12 avril 2025",
        image: screens,
        excerpt: "Pourquoi et comment concevoir vos sites en priorité pour les petits écrans afin de garantir une navigation fluide sur smartphone, tablette et ordinateur.",
        content: "Aujourd'hui, plus de la moitié des visites sur le web se font depuis un smartphone, souvent dans les transports ou d'une seule main avec le pouce. Concevoir en « Mobile First » consiste à dessiner d'abord l'interface pour un petit écran, puis à l'enrichir progressivement pour les tablettes et les ordinateurs.\n\nCette méthode oblige à aller à l'essentiel : si une information est claire et lisible sur 360 pixels de large, elle sera royale sur un grand écran de bureau."

    },
    {
        id: 6,
        title: "Découvrir les composants React",
        category: "React",
        date: "20 août 2026",
        image: reactcomponents,
        excerpt: "Comprenez la logique du découpage d'une interface en composants réutilisables pour rendre vos applications web plus modulaires et faciles à maintenir.",
        content:"Au début, mélanger du HTML et du JavaScript dans le même fichier (JSX) donne l'impression de naviguer dans une forêt de parenthèses et d'accolades. Puis vient le déclic : tout est composant !\n\nPlutôt que de copier-coller six fois le même bloc de code pour afficher six articles, on crée un tableau de données et on laisse la méthode .map() générer les cartes automatiquement. Le jour où l'on veut changer la couleur d'un bouton, une seule modification suffit pour mettre à jour toute la page."


    }


];


function Blog() {
    return (
        <>
            <div className="text-center my-5"> {/* Titre-Intro */}
                <h1 className="text-uppercase fw-bold">Mon Blog</h1>
                <p className="text-muted">Carnet de bord d'une développeuse en devenir : mes notes, mes tests et mes découvertes autour du web.</p>

                <div className="border-bottom border-primary border-4 w-25 mx-auto mt-3"></div> {/* bordure bleu */}

            </div> {/* Fin Titre-Intro */}

            <div className="container mb-5"> {/* conteneur avec margin-bottom n.5 */}
                <div className="row g-4 "> {/* ligne avec gouttière n. 4 */}

                    {/* map parcourt les éléments en haut et crée le tableau d'articles : 6 ou 12 col selon écran */}
                    {articles.map((article) => (
                        <div key={article.id} id={`article-${article.id}`}  className="col-md-6 col-lg-4">
                            {/* key = article correspondant à chaque id */}
                            <article className="card h-100 border-0 shadow"> {/* structure de la 'card' */}
                                <img
                                    src={article.image}
                                    className="card-img-top rounded-top"
                                    alt={article.title} />

                                <div className="card-body d-flex flex-column p-4">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="badge bg-primary bg-opacity-10 text-primary">
                                            {article.category}
                                        </span>
                                        <small className="text-muted">
                                            <i className="bi bi-calendar3 me-1"></i>{article.date}
                                        </small>
                                    </div>

                                    <h5 className="card-title fw-bold">{article.title}</h5>
                                    <p className="card-text text-muted">{article.excerpt}</p>

                                    <button type="button"
                                        className="btn btn-outline-primary mt-auto w-100"
                                        data-bs-toggle="modal"
                                        data-bs-target={"#modalArticle-" + article.id}
                                    >
                                        Lire l'article <i className="bi bi-arrow-right ms-1"></i>
                                    </button>
                                </div> {/* fin card-body */}
                            </article> {/* fin structure de la 'card' */}
                        </div> /* fin key */
                    ))}

                </div> {/* fin row */}
            </div> {/* fin container */}

            {/* Modales des articles */}
            {articles.map((article) => (
                <div
                    key={article.id}
                    className="modal fade"
                    id={"modalArticle-" + article.id}
                    tabIndex="-1"
                    aria-hidden="true"
                >
                    <div className="modal-dialog modal-dialog-centered modal-lg">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h5 className="modal-title fw-bold">{article.title}</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
                            </div> {/* fin modal-header */}

                            <div className="modal-body">
                                <img src={article.image} alt={article.title} className="img-fluid rounded mb-3" />
                                <p className="text-muted small">
                                    <span className="badge bg-primary bg-opacity-10 text-primary me-2">{article.category}</span>
                                    Publié le {article.date}
                                </p>
                                <p>{article.excerpt}</p>
                                <p style={{ whiteSpace: 'pre-line' }}>{article.content}</p>
                            </div> {/* fin modal-body */}

                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                            </div> {/* fin modal-footer */}

                        </div> {/* fin modal-content */}
                    </div> {/* fin modal-dialog */}
                </div> /* fin modal */
            ))}

        </>

    )
}
export default Blog;