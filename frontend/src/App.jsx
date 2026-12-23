import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Accueil from "./pages/Accueil";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import EvenementDetail from "./pages/EvenementDetail";
import Profil from "./pages/Profil";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* Pages publiques */}
        <Route index element={<Accueil />} />
        <Route path="connexion" element={<Connexion />} />
        <Route path="inscription" element={<Inscription />} />
        <Route path="evenements/:id" element={<EvenementDetail />} />

        {/* Pages réservées aux membres connectés */}
        <Route element={<ProtectedRoute />}>
          <Route path="profil" element={<Profil />} />
        </Route>

        {/* Pages réservées aux admins */}
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="admin" element={<Admin />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;