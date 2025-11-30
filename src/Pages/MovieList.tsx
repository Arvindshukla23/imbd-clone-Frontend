import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Star } from "lucide-react";

const MovieList = () => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  const Movies = [
    {
      id: 1,
      title: "Oppenheimer",
      rating: 9.0,
      image: "https://www.tvinsider.com/wp-content/uploads/2022/12/oppenheimer-movie.jpg",
      year: 2023,
      genre: ["Biography", "Drama", "History"],
    },
    {
      id: 2,
      title: "John Wick: Chapter 4",
      rating: 8.2,
      image: "https://cdn.theplaylist.net/wp-content/uploads/2023/02/16101411/John-Wick-4.jpg",
      year: 2023,
      genre: ["Action", "Thriller", "Crime"],
    },
    {
      id: 3,
      title: "Spider-Man: Across the Spider-Verse",
      rating: 8.9,
      image: "https://adrianvideoimage.com/wp-content/uploads/2023/05/Spider-Man-Across-the-Spider-Verse-Movie-Poster-scaled.jpg",
      year: 2023,
      genre: ["Animation", "Action", "Adventure"],
    },
    {
      id: 4,
      title: "Mission: Impossible – Dead Reckoning Part One",
      rating: 7.8,
      image: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/08/mission-impossible-fall.jpg",
      year: 2023,
      genre: ["Action", "Adventure", "Thriller"],
    },
    {
      id: 5,
      title: "Guardians of the Galaxy Vol. 3",
      rating: 8.1,
      image: "https://www.themoviedb.org/t/p/original/m6CasFMw1rcklHE0XVQKKIYRDGu.jpg",
      year: 2023,
      genre: ["Action", "Adventure", "Comedy"],
    },
    {
      id: 6,
      title: "The Batman",
      rating: 8.5,
      image: "https://www.popzara.com/wp-content/uploads/2022/06/the_batman_4k_featured.jpg",
      year: 2022,
      genre: ["Action", "Crime", "Drama"],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">
          {search ? `Search Results for "${search}"` : "Popular Movies"}
        </h1>

        <button className="flex items-center gap-2 bg-zinc-800 px-3 py-2 rounded-xl hover:bg-zinc-700 transition-colors">
          <SlidersHorizontal className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Movies Grid → 4 per Row on large screens */}
      <div className="grid grid-cols-3 gap-6">
        {Movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="group bg-zinc-900/50 rounded-xl overflow-hidden backdrop-blur-sm hover:scale-105 transition-transform duration-300"
          >
            
            {/* Poster */}
            <div className="relative">
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-80 object-cover"
              />
              <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-yellow-500 font-medium">
                  {movie.rating}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <h2 className="text-lg font-semibold text-white truncate">
                {movie.title}
              </h2>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-zinc-400">{movie.year}</span>
                <div className="flex gap-2">
                  {movie.genre.slice(0, 2).map((g) => (
                    <span
                      key={g}
                      className="text-xs px-2 py-1 bg-zinc-800 rounded-full text-zinc-300"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
