import { useState, useEffect } from "react";
import { Link } from 'react-router-dom';

function Footer() {

    /* 1. Etat par défaut : flèche invisible */
    const [isVisible, setIsVisible] = useState(false);

    /* 2. On surveille le défilement de la fenêtre */
    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 200);
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    /*3. Remontée douce au clic */
    const scrollToTop = (e) => {
        e.preventDefault(); /* Empêche le # de se rajouter à l'url */
        window.scrollTo({ top: 0, behavior: "smooth" });
    };



    return (
        <footer className="footer bg-dark text-light pt-5">
            <div className="container">

                <div className="row g-4"> {/* Ligne */}

                    <div className="col-md-6 col-lg-3"> {/* Colonne 1 */}

                        <p className=" h5 text-white fw-bold mb-3">Jane Doe</p>
                        <address className="fst-normal text-white-50">
                            <p className="mb-1">186, Rue des Glycines</p>
                            <p className="mb-1">83000 TOULON</p>
                            <p className="mb-1">Téléphone : 07 48 59 12 24</p>
                        </address>


                        <div className="d-flex gap-3 mt-3"> {/* Ligne réseaux sociaux */}

                            <Link to="/github" aria-label="Profil GitHub" className="text-light fs-4">
                                <i className="fa-brands fa-github"></i>
                                                         </Link>

                            <a href="https://linkedin.com" target="_blank" rel="nofollow noreferrer" aria-label="LinkedIn" className="text-light fs-4">
                                <i className="fa-brands fa-linkedin"></i>
                            </a>

                            <a href="https://x.com" target="_blank" rel="nofollow noreferrer" aria-label="X" className="text-light fs-4">
                                <i className="fa-brands fa-x-twitter"></i>
                            </a>

                        </div> {/*fin ligne liens réseaux sociaux */}

                    </div> {/* Fin colonne 1 */}

                    {/* Colonne 2 */} <div className="col-md-6 col-lg-3">
                        <p className=" h5 text-white text-opacity-75 fw-bold mb-3">Liens utiles</p>
                        <ul className="list-unstyled text-uppercase">
                            <li className="mb-1"><Link to='/' className="text-white-50 text-decoration-none" ><i className="fa-solid fa-chevron-right text-primary me-1"></i>Accueil</Link></li>
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/#about" ><i className="fa-solid fa-chevron-right text-primary me-1"></i>à propos</a></li>
                            <li className="mb-1"><Link to="/services" className="text-white-50 text-decoration-none"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Services</Link></li>
                            <li className="mb-1"><Link to="contact" className="text-white-50 text-decoration-none" ><i className="fa-solid fa-chevron-right text-primary me-1"></i>Me contacter</Link></li>
                            <li className="mb-1"><Link to="/mentionslegales" className="text-white-50 text-decoration-none" ><i className="fa-solid fa-chevron-right text-primary me-1"></i>Mentions légales</Link></li>
                        </ul>
                    </div> {/* Fin colonne 2  */}

                    {/* Colonne 3 */}
                    <div className="col-md-6 col-lg-3">
                        <p className=" h5 text-white text-opacity-75 fw-bold mb-3">Réalisations</p>
                        <ul className="list-unstyled">
                            <li className="mb-1">
                                <Link to="realisations" className="text-white-50 text-decoration-none" href="/maquette-probeats"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Maquette ProBeats avec Figma</Link></li>
                            <li className="mb-1">
                                <Link to="realisations" className="text-white-50 text-decoration-none" href="/fresh-food"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Fresh Food</Link></li>
                            <li className="mb-1">
                                <Link to="realisations" className="text-white-50 text-decoration-none" href="/restaurant-akira"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Restaurant Akira</Link></li>

                        </ul>
                    </div>
                    {/* Fin colonne 3  */}

                    {/* Colonne 4 */}

                    <div className="col-md-6 col-lg-3">
                        <p className=" h5 text-white text-opacity-75 fw-bold mb-3">Mes derniers articles</p>
                        <ul className="list-unstyled">
                            <li className="mb-1">
                                <a href="/blog#article-1" className="text-white-50 text-decoration-none"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Maquetter avec Figma</a>
                            </li>
                            <li className="mb-1">
                                <a href="/blog#article-2" className="text-white-50 text-decoration-none"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Les bases du HTML5 / CSS3</a>
                            </li>
                            <li className="mb-1">
                                <a href="/blog#article-3" className="text-white-50 text-decoration-none"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Débuter avec Bootstrap 5</a>
                            </li>
                            <li className="mb-1">
                                <a href="/blog#article-4" className="text-white-50 text-decoration-none"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Optimiser son SEO</a>
                            </li>
                            <li className="mb-1">
                                <a href="/blog#article-5" className="text-white-50 text-decoration-none"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Penser 'mobile-first'</a>
                            </li>
                            <li className="mb-1">
                                <a href="/blog#article-6" className="text-white-50 text-decoration-none"><i className="fa-solid fa-chevron-right text-primary me-1"></i>Découvrir les composants React</a>
                            </li>
                        </ul>
                    </div>{/* Fin colonne 4  */}

                </div> {/* Fin ligne */}

            </div> {/* fin container */}

            {/* copyright */}  <div className="bg-black text-white-50 text-center py-3 mt-5">
                <p className="mb-0">&copy; Designed by Jane Doe</p>
            </div> {/* fin copyright */}

            {isVisible && (
                <a
                    href="#"
                    onClick={scrollToTop}
                    aria-label="Retour en haut"
                    className="btn btn-primary position-fixed bottom-0 end-0 m-4 shadow"
                >
                    <i className="fa-solid fa-arrow-up"></i>
                </a>
            )}
        </footer>
    );
}

export default Footer;