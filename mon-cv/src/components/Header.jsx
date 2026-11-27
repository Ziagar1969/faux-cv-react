function Header () {
    return (
        <nav className=" navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
        <a href="#" className="navbar-brand">Jane DOE</a>{/* Logo */}

        <button className="navbar-toggler" 
        type="button"
        data-bs-toggle="collapse" 
        data-bs-target="#menuPrincipal">

        <span className="navbar-toggler-icon"></span>{/* Icône 3barres */}
        </button> {/* Bouton hamburger */}

        <div className="collapse navbar-collapse" id="menuPrincipal">
            <ul className="navbar-nav ms-auto text-uppercase">
                <li className="nav-item"><a href="#" className="nav-link active">Accueil</a></li>
                <li className="nav-item"><a href="#" className="nav-link">Services</a></li>
                  <li className="nav-item"><a href="#" className="nav-link">Réalisations</a></li>
                   <li className="nav-item"><a href="#" className="nav-link">Blog</a></li>
                     <li className="nav-item"><a href="#" className="nav-link">Me contacter</a></li> 
               
            </ul>
        </div> {/* Zone dépliable */}

        </div> {/* fin container */}
        </nav>
    )
}
export default Header;