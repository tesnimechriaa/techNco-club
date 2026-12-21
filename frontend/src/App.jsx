import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Accueil from "./pages/Accueil";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;