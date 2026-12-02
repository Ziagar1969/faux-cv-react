import { NavLink } from "react-router-dom";


function Header() {
    return (
        <nav className=" navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <NavLink className="navbar-brand">Jane DOE</NavLink>{/* Logo */}

                <button className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menuPrincipal">

                    <span className="navbar-toggler-icon"></span>{/* Icône 3barres */}
                </button> {/* Bouton hamburger */}

                <div className="collapse navbar-collapse" id="menuPrincipal">
                    <ul className="navbar-nav ms-auto text-uppercase">
                        <li className="nav-item">
                            <NavLink to="/" end className="nav-link">Accueil</NavLink></li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/services">Services</NavLink></li>
                        <li className="nav-item">
                            <NavLink className="nav-link"to="/realisations">Réalisations</NavLink></li>
                        <li className="nav-item">
                            <NavLink className="nav-link"to="/blog">Blog</NavLink></li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">Me contacter</NavLink></li>

                    </ul>
                </div> {/* Zone dépliable */}

            </div> {/* fin container */}
        </nav>
    )
}
export default Header;