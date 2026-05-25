import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";

function Chat() {
  return (
    <div className="mobile-frame">
      <TopNav />
      <h1 style={{ padding: "20px" }}>Chat Page</h1>
      <BottomNav />
    </div>
  );
}

export default Chat;