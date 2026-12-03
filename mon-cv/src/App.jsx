import './assets/CSS/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Accueil from './pages/Accueil.jsx';
import Services from './pages/Services';
import Header from './components/Header';
import Footer from './components/Footer';
import Banner from "./components/Banner";
import Blog from './pages/Blog';
import Réalisations from './pages/Réalisations.jsx';
import Contact from './pages/Contact.jsx';
import MentionsLegales
 from './pages/MentionsLegales.jsx';
 import GithubProfile from './pages/GithubProfile.jsx';
 



function App() {
 
 

  return (
    <BrowserRouter>
       <Header/>  
     <Banner />

       <main>
          <Routes>
            <Route path='/' element={<Accueil/>} />
            <Route path='/services' element={<Services />} />
            <Route path='/blog' element={<Blog />} />
            <Route path='/realisations' element={<Réalisations/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/mentionslegales' element={<MentionsLegales/>} />
            <Route path='/github' element={<GithubProfile/>}/>
                       </Routes>
    </main>

    <Footer/>
    </BrowserRouter>   
    
  );
}

export default App;