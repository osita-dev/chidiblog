import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ArticlePage from "./components/articlePage";
import Articles from "./components/articles/articles";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Articles listing page */}
          <Route path="/" element={<Articles />} />

          {/* Single article page (dynamic id param) */}
          <Route path="/article/:id" element={<ArticlePage />} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
