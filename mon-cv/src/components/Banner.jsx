import { useLocation } from 'react-router-dom';
import bannerMobile from '../assets/images/banners/banner-mobile.jpg';
import bannerTablette from '../assets/images/banners/banner-tablette.jpg';
import bannerDesktop from '../assets/images/banners/banner.jpg';

function Banner() {
  const location = useLocation();
  const pagesSansBanniere = ['/', '/mentions-legales'];

  if (pagesSansBanniere.includes(location.pathname)) {
    return null; // Ne rien afficher si la page est dans la liste noire
  }

  return (
    <div>
      {/* Mobile */}
      <img src={bannerMobile} alt="Bannière" className="img-fluid w-100 d-block d-md-none"
        style={{ height: '140px', objectFit: 'cover' }}
      />

      {/* Tablette */}
      <img src={bannerTablette} alt="Bannière" className="img-fluid w-100 d-none d-md-block d-lg-none"
        style={{ height: '180px', objectFit: 'cover' }}

      />

      {/* Grand écran */}
      <img src={bannerDesktop} alt="Bannière" className="img-fluid w-100 d-none d-lg-block"
        style={{ height: '180px', objectFit: 'cover' }}
      />
    </div>
  );
}

export default Banner;
