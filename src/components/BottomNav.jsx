import { Link } from "react-router-dom";

function BottomNav() {
  return (
    <div className="bottom-nav">
      <Link to="/chat">💬</Link>
      <Link to="/">🏠</Link>
      <Link to="/notif">🔔</Link>
      <Link to="/profile">👤</Link>
    </div>
  );
}

export default BottomNav;