import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";
import { useTheme } from "../context/ThemeContext";
import { initiales } from "../utils/initiales";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, basculerTheme } = useTheme();

  const seDeconnecter = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="conteneur">
        <Link to="/" className="logo">
          Tech<span>'N'</span>Co
        </Link>

        <nav className="menu" aria-label="Navigation principale">
          <NavLink to="/" end>Événements</NavLink>
          {user && <NavLink to="/profil">Mon espace</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin">Administration</NavLink>}
        </nav>

        <div className="actions">
          <button
            type="button"
            className="btn btn-clair btn-theme"
            onClick={basculerTheme}
            aria-label={theme === "clair" ? "Passer en mode sombre" : "Passer en mode clair"}
            title={theme === "clair" ? "Mode sombre" : "Mode clair"}
          >
            {theme === "clair" ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
          </button>

          {user ? (
            <>
                           <span
                className="initiales petit"
                role="img"
                aria-label={`Connecté en tant que ${user.nom}`}
                title={user.nom}
              >
                {initiales(user.nom)}
              </span>
              <button type="button" className="btn btn-clair" onClick={seDeconnecter}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" />
                </svg>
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