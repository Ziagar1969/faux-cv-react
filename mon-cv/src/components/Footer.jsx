import { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
function Footer() {
   
    /* 1. Etat par défaut : flèche invisible */
    const [isVisible, setIsVisible] =useState(false); 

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
        window.scrollTo({ top: 0, behavior: "smooth"});
    };



    return (
        <footer className="footer bg-dark text-light pt-5">
            <div className="container">

                <div className="row g-4"> {/* Ligne */}

                    <div className="col-md-6 col-lg-3"> {/* Colonne 1 */}

                        <h5 className="text-white fw-bold mb-3">Jane Doe</h5>
                        <address className="fst-normal text-white-50">
                            <p className="mb-1">6, Chemin des Glycines</p>
                            <p className="mb-1">83000 TOULON</p>
                            <p className="mb-1">Téléphone : 07 48 59 12</p>
                        </address>


                        <div className="d-flex gap-3 mt-3"> {/* Ligne réseaux sociaux */}

                            <a href="https://github.com" target="_blank" rel="nofollow noreferrer" aria-label="GitHub" className="text-light fs-4">
                                <i className="bi bi-github"></i>
                            </a>

                            <a href="https://linkedin.com" target="_blank" rel="nofollow noreferrer" aria-label="LinkedIn" className="text-light fs-4">
                                <i className="bi bi-linkedin"></i>
                            </a>

                            <a href="https://x.com" target="_blank" rel="nofollow noreferrer" aria-label="X" className="text-light fs-4">
                                <i className="bi bi-twitter-x"></i>
                            </a>

                        </div> {/*fin ligne liens réseaux sociaux */}

                    </div> {/* Fin colonne 1 */}

                    {/* Colonne 2 */} <div className="col-md-6 col-lg-3">
                        <h5 className="text-white text-opacity-75 fw-bold mb-3">Liens utiles</h5>
                        <ul className="list-unstyled text-uppercase">
                            <li className="mb-1"><Link to='/' className="text-white-50 text-decoration-none" ><i className="bi bi-chevron-right text-primary me-1"></i>Accueil</Link></li>
                            <li className="mb-1"><a  className="text-white-50 text-decoration-none" href="/#about" ><i className="bi bi-chevron-right text-primary me-1"></i>à propos</a></li>
                            <li className="mb-1"><Link to="/services"className="text-white-50 text-decoration-none"><i className="bi bi-chevron-right text-primary me-1"></i>Services</Link></li>
                            <li className="mb-1"><Link to="contact" className="text-white-50 text-decoration-none" ><i className="bi bi-chevron-right text-primary me-1"></i>Me contacter</Link></li>
                            <li className="mb-1"><Link to="/mentions" className="text-white-50 text-decoration-none" ><i className="bi bi-chevron-right text-primary me-1"></i>Mentions légales</Link></li>
                        </ul>
                    </div> {/* Fin colonne 2  */}

                    {/* Colonne 3 */} <div className="col-md-6 col-lg-3">
                        <h5 className="text-white text-opacity-75 fw-bold mb-3">Réalisations</h5>
                        <ul className="list-unstyled">
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/maquette-probeats"><i className="bi bi-chevron-right text-primary me-1"></i>Maquette ProBeats avec Figma</a></li>
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/fresh-food"><i className="bi bi-chevron-right text-primary me-1"></i>Fresh Food</a></li>
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/restaurant-akira"><i className="bi bi-chevron-right text-primary me-1"></i>Restaurant Akira</a></li>

                        </ul>
                    </div> {/* Fin colonne 3  */}

                    {/* Colonne 4 */} <div className="col-md-6 col-lg-3">
                        <h5 className="text-white text-opacity-75 fw-bold mb-3">Mes derniers articles</h5>
                        <ul className="list-unstyled">
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/maquetter-avec-figma"><i className="bi bi-chevron-right text-primary me-1"></i>Maquetter avec Figma</a></li>
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/html-css-moderne"><i className="bi bi-chevron-right text-primary me-1"></i>Les bases du HTML5 / CSS3</a></li>
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/site-web-bootstrap5"><i className="bi bi-chevron-right text-primary me-1"></i>Débuter avec Bootstrap 5</a></li>
                            <li className="mb-1"><a className="text-white-50 text-decoration-none" href="/portfolio-referencement"><i className="bi bi-chevron-right text-primary me-1"></i>Optimiser son SEO</a></li>

                        </ul>
                    </div> {/* Fin colonne 4  */}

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
                    <i className="bi bi-arrow-up"></i>
                </a>
            )}
        </footer>
    );
}

export default Footer;