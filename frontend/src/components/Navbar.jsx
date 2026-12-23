import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const seDeconnecter = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="conteneur">
        <Link to="/" className="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <rect width="40" height="40" rx="12" fill="#e8502a" />
            <path d="M20 7l3.6 9.2 9.4.8-7.2 6.2 2.3 9.3L20 27.4l-8.1 5.1 2.3-9.3L7 17l9.4-.8z" fill="#fff3d6" />
          </svg>
          Nejma
        </Link>

        <nav className="menu" aria-label="Navigation principale">
          <NavLink to="/" end>Événements</NavLink>
          {user && <NavLink to="/profil">Mon espace</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin">Administration</NavLink>}
        </nav>

        <div className="actions">
          {user ? (
            <>
              <span>Bonjour, <strong>{user.nom}</strong></span>
              <button type="button" className="btn btn-clair" onClick={seDeconnecter}>
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/connexion" className="btn btn-clair">Connexion</Link>
              <Link to="/inscription" className="btn">Adhérer</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;