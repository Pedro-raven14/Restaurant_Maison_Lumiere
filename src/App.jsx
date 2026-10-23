import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import Histoire    from './components/Histoire';
import Menu        from './components/Menu';
import Galerie     from './components/Galerie';
import Reservation from './components/Reservation';
import Contact     from './components/Contact';
import Footer      from './components/Footer';

function HomePage() {
  return (
    <>
      <Hero />
      <Histoire />
      <Menu />
      <Galerie />
      <Reservation />
      <Contact />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Redirects — toutes les routes inconnues reviennent à l'accueil */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
