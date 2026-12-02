function Services () {
    return (
    <main className='container py-5'>

     {/* En-tête de la page */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Mes Services</h1>
        <p className="lead text-muted">
          Des solutions sur mesure pour concevoir et développer vos projets web.
        </p>

      </div> {/* Fin de l'en-tête */}


    <div className='row g-4'> 
      
       {/* Service 1 */}
      <div className="col-md-4"> 
        <div className="card h-100 shadow-sm border-0">    
          <div className="card-body p-4 text-center">
         <i className="fa-brands fa-figma fs-1 text-primary mb-3 d-block"></i>

    <h3 className="card-title fw-bold mb-3">Design UI/UX</h3>
      <p className="card-text text muted">Création de maquettes modernes, prototypes interactifs et identités visuelles sur Figma.</p>
     </div> {/* Fin card-body 1 */}
        </div> {/* Fin card 1*/} 
      </div> {/*Fin colonne 1 */} 

        {/* Service 2 */}
       <div className="col-md-4"> 
        <div className="card h-100 shadow-sm border-0">    
     
         <div className="card-body p-4 text-center">
         <i className="fa-solid fa-file-code fs-1 text-primary mb-3 d-block"></i>

          <h3 className="card-title fw-bold mb-3">Intégration Web</h3>
          <p className="card-text text muted">Création de maquettes modernes, prototypes interactifs et identités visuelles sur Figma.</p>
             </div> {/* Fin card 1*/} 
          </div> {/* Fin card-body 2 */}
      </div> {/*Fin colonne 2 */} 

       {/* Service 3 */}
       <div className="col-md-4"> 
        <div className="card h-100 shadow-sm border-0">    
      
         <div className="card-body p-4 text-center"> 
    <i className="fa-brands fa-react fs-1 text-primary mb-3 d-block"></i>
     
          <h3 className="card-title fw-bold mb-3">Développement React</h3>
          <p className="card-text text muted">Applications React</p>
          </div> {/* Fin card-body 3 */}
            </div> {/* Fin card 2*/} 
      </div> {/*Fin colonne 3 */} 
    </div>  {/* Fin de la ligne */} 
    
    </main>
    );
}
    
    
    export default Services;
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    

