import React from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Header from "./components/Header";
import Teams from "./pages/Teams";
import Register from "./pages/Register";
import Footer from "./components/Footer";
import HighlightDetails from "./pages/HighlightDetails";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/">
          <Route path="" element={<Header section={0} />} />
          <Route path="events" element={<Header section={1} />} />
          <Route path="team" element={<Header section={2} />} />
          <Route path="highlights" element={<Header section={0} />} />
        </Route>
      </Routes>

      <Routes>
        <Route path="/">
          <Route path="" element={<Home />} />
          <Route path="events" element={<Events />} />
          <Route path="team" element={<Teams />} />
          <Route path="register" element={<Register />} />
          <Route path="highlights" element={<HighlightDetails />} />
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
