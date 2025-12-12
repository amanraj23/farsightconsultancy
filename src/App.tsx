import { Router, useLocation } from './components/Router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

function AppContent() {
  const location = useLocation();

  let CurrentPage;
  switch (location) {
    case '/services':
      CurrentPage = Services;
      break;
    case '/about':
      CurrentPage = About;
      break;
    case '/contact':
      CurrentPage = Contact;
      break;
    default:
      CurrentPage = Home;
  }

  return (
    <>
      <Navbar />
      <CurrentPage />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
