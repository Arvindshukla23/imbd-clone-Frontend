// src/Pages/Home.tsx
import React from "react";
import Hero from "../components/Hero.tsx"; // ✅ correct path
import { Award, Clock, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom"; // ✅ correct import
import MovieCarousel from "../components/MovieCarousel.tsx";

const HomePage: React.FC = () => {
  const trendingMovies = [
    {
      id: 1,
      title: "Oppenheimer",
      rating: 9.0,
      image: "https://c8.alamy.com/comp/2KEBWK7/oppenheimer-movie-poster-2KEBWK7.jpg",
      year: 2023,
      genre: ["Biography", "Drama", "History"]
    },
    {
      id: 2,
      title: "John Wick: Chapter 4",
      rating: 8.2,
      image: "https://m.media-amazon.com/images/S/pv-target-images/6d3d1461d50778271845ce7ec81ba2c5d76a20f7f84e5061cd099aabaedc77f9.jpg",
      year: 2023,
      genre: ["Action", "Thriller", "Crime"]
    },
    {
      id: 3,
      title: "Spider-Man: Across the Spider-Verse",
      rating: 8.9,
      image: "https://adrianvideoimage.com/wp-content/uploads/2023/05/Spider-Man-Across-the-Spider-Verse-Movie-Poster-scaled.jpg",
      year: 2023,
      genre: ["Animation", "Action", "Adventure"]
    },
    {
      id: 4,
      title: "Mission: Impossible – Dead Reckoning Part One",
      rating: 7.8,
      image: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/08/mission-impossible-fall.jpg",
      year: 2023,
      genre: ["Action", "Adventure", "Thriller"]
    },
    {
      id: 5,
      title: "Guardians of the Galaxy Vol. 3",
      rating: 8.1,
      image: "https://www.themoviedb.org/t/p/original/m6CasFMw1rcklHE0XVQKKIYRDGu.jpg",
      year: 2023,
      genre: ["Action", "Adventure", "Comedy"]
    },
    {
      id: 6,
      title: "The Batman",
      rating: 8.5,
      image: "https://m.media-amazon.com/images/M/MV5BOTkwOTZlNWEtN2YxMS00MzY0LWExMzItN2RjMzYzZjFkZGJlXkEyXkFqcGc@._V1_.jpg",
      year: 2022,
      genre: ["Action", "Crime", "Drama"]
    }
  ];

  const upComingMovies = [
    {
      id: 1,
      title: "Avengers: Secret Wars",
      image:
        "https://images.thedirect.com/media/article_full/avet.jpg",
      year: 2026,
      genre: ["Action", "Adventure", "Sci-Fi"]
    },
    {
      id: 2,
      title: "The Batman: Part II",
      image:
        "https://static1.moviewebimages.com/wordpress/wp-content/uploads/2024/09/the-batman-2-release-date-delayed-a-year-to-october-2-2026-v0-xwt_fpstwyr7k9eio4ohdnotc-rsrbbvihrmcuaztyq.jpg",
      year: 2026,
      genre: ["Action", "Crime", "Drama"]
    },
    {
      id: 3,
      title: "How to Train Your Dragon (Live Action)",
      image:
        "https://static1.srcdn.com/wordpress/wp-content/uploads/2025/06/mason-thames-as-hiccup-riding-toothless-in-how-to-train-your-dragon.jpg",
      year: 2025,
      genre: ["Action", "Adventure", "Fantasy"]
    },
    {
      id: 4,
      title: "Shrek 5",
      image:
        "https://i.ytimg.com/vi/O6kIGtz2d3o/maxresdefault.jpg",
      year: 2026,
      genre: ["Animation", "Comedy", "Family"]
    },
    {
      id: 5,
      title: "Superman: Legacy",
      image: "https://highoncinemaa.com/wp-content/uploads/2023/06/paulo-henrique-superman-legacy.jpg",
      year: 2025,
      genre: ["Action", "Adventure", "Fantasy"]
    }
  ];

  const categories = [
    { icon: TrendingUp, label: "Trending", path: "/movies?sort=trending", color: "bg-yellow-500" },
    { icon: Star, label: "Top Rated", path: "/top-rated", color: "bg-purple-500" },
    { icon: Clock, label: "Coming Soon", path: "/coming-soon", color: "bg-blue-500" },
    { icon: Award, label: "Awards", path: "/awards", color: "bg-red-500" },
  ];

  return (
    <>
      <Hero featuredMovies={trendingMovies} />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={category.path}
              className={`${category.color} p-4 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity`}
            >
              <category.icon className="w-5 h-5" />
              <span className="font-medium">{category.label}</span>
            </Link>
          ))}
        </div>
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-yellow-500" />
              Trending Now
            </h2>
            <Link to="/movies?sort-trending" className="text-yellow-500 hover:texxt-yellow-400">
              View All
            </Link>
          </div>
          <MovieCarousel movies={trendingMovies} />
        </section>
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Clock className="w-6 h-6 text-yellow-500" />
              Coming Soon
            </h2>
            <Link to="/coming-soon" className="text-yellow-500 hover:texxt-yellow-400">
              View All
            </Link>
          </div>
          <MovieCarousel movies={upComingMovies} />
        </section>
      </main>
    </>
  );
};

export default HomePage;


