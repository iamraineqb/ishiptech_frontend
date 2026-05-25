import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";

function Notif() {
  return (
    <div className="mobile-frame">
      <TopNav />
      <h1 style={{ padding: "20px" }}>Notification Page</h1>
      <BottomNav />
    </div>
  );
}

export default Notif;