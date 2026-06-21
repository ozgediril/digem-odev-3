import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Poets from "./pages/Poets";
import Poems from "./pages/Poems";
import Events from "./pages/Events";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Anasayfa</Link> |{" "}
        <Link to="/poets">Şairler</Link> |{" "}
        <Link to="/poems">Şiirler</Link> |{" "}
        <Link to="/events">Etkinlikler</Link> |{" "}
        <Link to="/about">Hakkında</Link> |{" "}
        <Link to="/contact">İletişim</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/poets" element={<Poets />} />
        <Route path="/poems" element={<Poems />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;