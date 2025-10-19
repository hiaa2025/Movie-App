import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";

import Genre from "./components/Genre";
import Country from "./components/Country";
import Breadcrumbs from "./components/Breadcrumbs";
import Homepage from "./pages/home";
import MovieDetails from "./pages/MovieDetails";
import Movies from "./pages/Movies";
import MainLayout from "./layouts/mainLayout";
import Category from "./pages/Category";
import NotFound from "./pages/notFound";

function App() {
  return (
    <div className="App scrollable">
      <BrowserRouter>
        {/* <Breadcrumbs />  */}
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/genre" element={<Genre />} />
            <Route path="/genre/country" element={<Country />} />
            <Route path="/country" element={<Country />} />
            <Route path="/movies" element={<Movies />}>
              <Route path=":movieId" element={<MovieDetails />} />
            </Route>
            <Route path="category/:category" element={<Category />} />
          </Route>
          {/* <Route path="/bradcrumbs" element={<Bradcrumbs />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
