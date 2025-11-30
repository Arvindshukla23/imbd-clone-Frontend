import './App.css';
import Navbar from './components/Navbar.tsx';
import HomePage from './Pages/Home.tsx';
import { Routes, Route } from 'react-router-dom';
import MovieList from './Pages/MovieList.tsx';
import MovieDetails from './Pages/MovieDetails.tsx';
import Toprated from './Pages/Toprated.jsx';
import Actordetails from './Pages/Actordetails.tsx';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/actor/:id" element={<Actordetails />} />
        <Route path="/top-rated" element={<Toprated />} />
      </Routes>
    </div>
  );
}


export default App;
