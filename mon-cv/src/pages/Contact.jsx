import enveloppe from "../assets/images/enveloppe.png";

function Contact() {
    return (
        <>
            <div
                className="py-5"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 105, 255, 0.5), rgba(0, 105, 255, 0.5)), url(${enveloppe})`,
                    backgroundRepeat: "repeat",
                    backgroundSize: "200px auto",
                    backgroundPosition: "top left",
                }}
            >
                <div className="container"> {/* conteneur principal */}
                    <div className="bg-white p-4 p-md-5 rounded shadow-sm"> {/* Feuille blanche unique */}

                        <div className="text-center mb-5"> {/* Titre avec marge blanche en dessous (mb-5) */}
                            <h1 className="text-uppercase fw-bold">Me contacter</h1>
                            <p className="fw-semibold text-muted pb-3">
                                Pour toute demande de renseignements ou de devis, merci de privilégier le formulaire de contact.
                            </p>
                            <div className="border-bottom border-primary border-4 w-25 mx-auto"></div> {/* bordure bleue */}
                        </div> {/* Fin titre */}

                        <div className="row g-4"> {/* ligne avec gouttière n. 4 */}
                            <div className="col-md-6"> {/* Colonne de gauche */}
                                <h3 className="fw-bold border-bottom border-primary border-3 pb-2 mb-4">Formulaire de contact</h3>
                                <form>
                                    <input type="text" className="form-control mb-3" placeholder="Votre nom" required />
                                    <input type="email" className="form-control mb-3" placeholder="Votre adresse email" required />
                                    <input type="tel" className="form-control mb-3" placeholder="Votre numéro de téléphone" required />
                                    <input type="text" className="form-control mb-3" placeholder="Sujet" required />
                                    <textarea className="form-control mb-3" rows="5" placeholder="Votre message" required></textarea>

                                    <div className="text-center">
                                        <button type="submit" className="btn btn-primary px-4">
                                            Envoyer
                                        </button>
                                    </div>
                                </form>
                            </div> {/* Fin colonne de gauche */}

                            <div className="col-md-6"> {/* Colonne de droite */}
                                <h3 className="fw-bold border-bottom border-primary border-3 pb-2 mb-4">
                                    Mes coordonnées
                                </h3>

                                <address className="mb-4"> {/* fa : font awesome */}
                                    <p className="mb-1"><i className="fa-solid fa-location-dot me-2"></i>186 Rue des Glycines, 83200 Toulon, France</p>
                                    <p className="mb-1"><i className="fa-solid fa-mobile-screen-button me-2"></i>07 48 59 12 24</p>
                                    <p className="mb-0"><i className="fa-solid fa-envelope me-2"></i>jane.doe@gmail.com</p>
                                </address>

                                <div className="ratio ratio-16x9 rounded overflow-hidden shadow-sm">
                                    <iframe
                                        className="w-100 h-100 border-0"
                                        src="https://maps.google.com/maps?q=186+Rue+des+Glycines+83200+Toulon&output=embed"
                                        title="Localisation Jane Doe Toulon"
                                        loading="lazy"
                                    ></iframe>
                                </div> {/* fin map */}
                            </div> {/* Fin colonne de droite */}

                        </div> {/* fin row */}
                    </div> {/* fin feuille blanche */}
                </div> {/* fin container */}
            </div> {/* Fin background-img */}
        </>
    );
}

export default Contact;
