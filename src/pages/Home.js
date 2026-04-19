import Header from "../components/Header";
import HeroBanner from "../components/HeroBanner";
import Categories from "../components/Categories";
import Trends from "../components/Trends.js";
import NewProducts from "../components/NewProducts";
import FurnitureCarousel from "../components/FurnitureCarousel";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Header />
      <HeroBanner />
      <Categories />
      <FurnitureCarousel />
      <NewProducts />
      <Trends />
      <Footer />
    </div>
  );
}

export default Home;