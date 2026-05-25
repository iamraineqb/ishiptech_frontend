import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";

function Profile() {
  return (
    <div className="mobile-frame">
      <TopNav />
      <h1 style={{ padding: "20px" }}>Profile Page</h1>
      <BottomNav />
    </div>
  );
}

export default Profile;