import { useState, useEffect } from "react";

/* Fonction séparée chargée uniquement de l'affichage des informations du profil */
function ProfileCard({ user }) {
    return (
        <div className="card shadow-sm mx-auto p-4 text-center" style={{ maxWidth: "500px" }}>
            <img
                src={user.avatar_url}
                alt={user.name || user.login}
                className="rounded-circle mx-auto mb-3 shadow"
                style={{ width: "160px", height: "160px", objectFit: "cover" }}
            />
            <h2 className="fw-bold">{user.name || user.login}</h2>
            <p className="text-muted">{user.bio}</p>

            <ul className="list-group list-group-flush text-start my-3">
                <li className="list-group-item">
                    <i className="fa-solid fa-location-dot text-primary me-2"></i>
                    Lieu : {user.location || "Non renseigné"}
                </li>
                <li className="list-group-item">
                    <i className="fa-solid fa-box-archive text-primary me-2"></i>
                    Dépôts publics : <strong>{user.public_repos}</strong>
                </li>
                <li className="list-group-item">
                    <i className="fa-solid fa-users text-primary me-2"></i>
                    Abonnés (followers) : <strong>{user.followers}</strong>
                </li>
                <li className="list-group-item">
                    <i className="fa-solid fa-user-group text-primary me-2"></i>
                    Abonnements (following) : <strong>{user.following}</strong>
                </li>
            </ul>

            <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
            >
                <i className="fa-brands fa-github me-2"></i>Voir sur GitHub
            </a>
        </div>
    );
}

/* Composant principal avec les hooks useState et useEffect */
function GithubProfile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        
        fetch("https://api.github.com/users/Ziagar1969")
            .then((response) => response.json())
            .then((data) => setUser(data))
            .catch((error) => console.error("Erreur lors de la récupération GitHub :", error));
    }, []);

    return (
        <div className="container my-5">
            <div className="text-center mb-5">
                <h1 className="text-uppercase fw-bold">Profil GitHub</h1>
                <div className="border-bottom border-primary border-4 w-25 mx-auto mt-3"></div>
            </div>

            {!user ? (
                <p className="text-center text-muted">Chargement des informations du profil...</p>
            ) : (
                <ProfileCard user={user} />
            )}
        </div>
    );
}

export default GithubProfile;
