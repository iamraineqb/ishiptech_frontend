import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";

function Home() {
  return (
    <div className="mobile-frame">
      <TopNav />

      <div className="search-box">
        <input type="text" placeholder="What are you looking for?" />
      </div>

      <div className="brands">
        <span>Logitech</span>
        <span>ASUS</span>
        <span>HyperX</span>
        <span>Xbox</span>
      </div>

      <div className="sale-banner">
        <h3>Year-End Sale</h3>
        <p>Up to 90%</p>
        <button>Shop Now</button>
      </div>

      <BottomNav />
    </div>
  );
}

export default Home;