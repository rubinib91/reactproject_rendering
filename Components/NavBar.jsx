
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <div className="navbar">
        <div className="logo">🎬 MovieTime</div>
        <div className="links">
          <Link to="">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/crew">Crew</Link>
          <Link to="/tickets">Tickets</Link>
        </div>
      </div>
    </>
  );
};

export default NavBar;
