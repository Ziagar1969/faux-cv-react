import { useEffect } from "react";

function MentionsLegales() {
    useEffect(() => {
        const meta = document.createElement("meta");
        meta.name = "robots";
        meta.content = "noindex";
        document.head.appendChild(meta);
        return () => document.head.removeChild(meta);
    }, []);

    return (
        <>
            <div className="text-center my-5">
                <h1 className="text-uppercase fw-bold">Mentions légales</h1>
                <div className="border-bottom border-primary border-4 w-25 mx-auto mt-3"></div>
            </div>

            <div className="container mb-5">
                <div className="accordion" id="accordionMentions">

                    {/* Panneau 1 : Éditeur du site */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="headingOne">
                            <button
                                className="accordion-button"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#collapseOne"
                                aria-expanded="true"
                                aria-controls="collapseOne"
                            >
                                Éditeur du site
                            </button>
                        </h2>
                        <div
                            id="collapseOne"
                            className="accordion-collapse collapse show"
                            aria-labelledby="headingOne"
                            data-bs-parent="#accordionMentions"
                        >
                            <div className="accordion-body">
                                <h3 className="fw-bold">Jane Doe</h3>
                                <p className="mb-1"><i className="fa-solid fa-location-dot me-2"></i>186 Rue des Glycines, 83200 Toulon, France</p>
                                <p className="mb-1"><i className="fa-solid fa-mobile-screen-button me-2"></i>07 48 59 12 24</p>
                                <p className="mb-0"><i className="fa-solid fa-envelope me-2"></i>jane.doe@gmail.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Panneau 2 : Hébergeur */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="headingTwo">
                            <button
                                className="accordion-button collapsed"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#collapseTwo"
                                aria-expanded="false"
                                aria-controls="collapseTwo"
                            >
                                Hébergeur
                            </button>
                        </h2>
                        <div
                            id="collapseTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="headingTwo"
                            data-bs-parent="#accordionMentions"
                        >
                            <div className="accordion-body">
                                <h3 className="fw-bold">Alwaysdata</h3>
                                <p className="mb-1">91 rue du Faubourg Saint-Honoré, 75008 Paris</p>
                                <p className="mb-0">
                                    <i className="fa-solid fa-globe me-2"></i>
                                    <a href="https://alwaysdata.com" target="_blank" rel="noopener noreferrer">
                                        ://alwaysdata.com
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Panneau 3 : Crédits */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="headingThree">
                            <button
                                className="accordion-button collapsed"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#collapseThree"
                                aria-expanded="false"
                                aria-controls="collapseThree"
                            >
                                Crédits
                            </button>
                        </h2>
                        <div
                            id="collapseThree"
                            className="accordion-collapse collapse"
                            aria-labelledby="headingThree"
                            data-bs-parent="#accordionMentions"
                        >
                            <div className="accordion-body">
                                <h3 className="fw-bold">Crédits</h3>
                                <p className="mb-1">Site développé par Jane Doe, étudiante développeuse web.</p>
                                <p className="mb-0">
                                    Les images libres de droits sont issues du site{" "}
                                    <a href="https://pixabay.com" target="_blank" rel="noopener noreferrer">
                                        Pixabay
                                    </a>.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default MentionsLegales;
