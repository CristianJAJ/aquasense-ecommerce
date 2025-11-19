import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import CartPage from './components/CartPage/CartPage';
import { ContactForm } from './components/ContactForm/ContactForm.jsx';
import FAQ from './components/FAQ/FAQ';
import FloatingCart from './components/FloatingCart/FloatingCart';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import HeroProduct from './components/HeroProduct/HeroProduct';
import RutaMapa from './components/map/RutaMapa.jsx';
import MonitoringPage from './components/MonitoringPage/MonitoringPage.jsx'; // ✅ DESCOMENTADA
import ProblemSolver from './components/ProblemSolver/ProblemSolver';
import ProductDetails from './components/ProductDetails/ProductDetails';
import PurchaseFlow from './components/PurchaseFlow/PurchaseFlow';
import SensorDetailsSection from './components/SensorDetailsSection/SensorDetailsSection';

// Componente de página de inicio
const HomePage = () => (
  <>
    <HeroProduct />
    <ProductDetails />
    <SensorDetailsSection />
    <PurchaseFlow />
    <ProblemSolver />
    <RutaMapa />
    <FAQ />
    <ContactForm />
  </>
);

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/" element={<HomePage />} />
          <Route path="/product-details" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          
          {/* Ruta de Monitoreo - ✅ DESCOMENTADA */}
          <Route path="/monitoreo" element={<MonitoringPage />} />
        </Routes>
      </main>
      <FloatingCart />
      <Footer />
    </Router>
  );
}

export default App;