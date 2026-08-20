import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import Navbar from "./components/navigation/Navbar.jsx";
import CitrusCursor from "./components/cursor/CitrusCursor.jsx";
import HomeTransitions from "./components/transitions/HomeTransitions.jsx";

/* HOMEPAGE SECTIONS */
import CinematicHero from "./sections/Hero/CinematicHero.jsx";
import FlavorGallery from "./sections/Gallery/FlavorGallery.jsx";
import BrandMasthead from "./sections/Masthead/BrandMasthead.jsx";
import IngredientsBento from "./sections/Bento/IngredientsBento.jsx";
import ProductShowcase from "./sections/ProductShowcase/ProductShowcase.jsx";
import BrandStory from "./sections/Story/BrandStory.jsx";
import FinalCTA from "./sections/FinalCTA/FinalCTA.jsx";

/* PAGES */
import FlavorsPage from "./pages/FlavorsPage.jsx";
import StoryPage from "./pages/StoryPage.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";


function HomePage() {
  return (
    <>
      <HomeTransitions />
      <Navbar />

      <main className="homepage">
        <CinematicHero />

        <div className="homepage-transition homepage-transition--hero">
          <span className="homepage-section-accent" />
        </div>

        <FlavorGallery />

        <div className="homepage-transition homepage-transition--collection">
          <span className="homepage-section-accent" />
        </div>

        <BrandMasthead />

        <IngredientsBento />

        <div className="homepage-transition homepage-transition--ingredients">
          <span className="homepage-section-accent" />
        </div>

        <ProductShowcase />

        <div className="homepage-transition homepage-transition--showcase">
          <span className="homepage-section-accent" />
        </div>

        <BrandStory />

        <div className="homepage-transition homepage-transition--story">
          <span className="homepage-section-accent" />
        </div>

        <FinalCTA />
      </main>
    </>
  );
}


function FlavorsRoute() {
  return (
    <>
      <Navbar />
      <FlavorsPage />
    </>
  );
}


function StoryRoute() {
  return (
    <>
      <Navbar />
      <StoryPage />
    </>
  );
}


function ShopRoute() {
  return (
    <>
      <Navbar />
      <ShopPage />
    </>
  );
}


function ContactRoute() {
  return (
    <>
      <Navbar />
      <ContactPage />
    </>
  );
}


function App() {
  return (
    <BrowserRouter>
      <CitrusCursor />

      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/flavors"
          element={<FlavorsRoute />}
        />

        <Route
          path="/story"
          element={<StoryRoute />}
        />

        <Route
          path="/shop"
          element={<ShopRoute />}
        />

        <Route
          path="/contact"
          element={<ContactRoute />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;