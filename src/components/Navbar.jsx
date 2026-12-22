import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <div className="nav-inner">
        <NavLink to="/" className="logo"><span className="brand-icon">T</span> TechStore</NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/ajouter">Ajouter</NavLink>
          <NavLink to="/recherche">Recherche</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
