import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';


const Toprated = () => {
    const movies = [
        {
            id: 1,
            title: "The Shawshank Redemption",
            rating: 9.3,
            image: "https://image.tmdb.org/t/p/original/36ewyr1LdwwedDQhrlmhsi1nlnc.jpg",
            year: 1994,
            votes: "3.14M",
            rank: 1
        },
        {
            id: 2,
            title: "The Godfather",
            rating: 9.2,
            image: "https://ntvb.tmsimg.com/assets/p6326_v_h8_be.jpg?w=1280&h=720",
            year: 1972,
            votes: "2.21M",
            rank: 2
        },
        {
            id: 3,
            title: "The Dark Knight",
            rating: 9.1,
            image: "https://cdn.vox-cdn.com/thumbor/dHkTpyBO9xjV0XXze1pD3w1DfEQ=/0x0:2700x1800/2120x1413/filters:focal(1006x666:1438x1098)/cdn.vox-cdn.com/uploads/chorus_image/image/63231673/the_dark_knight_poster_crop_2700.0.jpg",
            year: 2008,
            votes: "3.11M",
            rank: 3
        },
        {
            id: 4,
            title: "The Godfather Part II",
            rating: 9.0,
            image: "https://wallpapercave.com/wp/wp4119184.jpg",
            year: 1974,
            votes: "1.52M",
            rank: 4
        },
        {
            id: 5,
            title: "12 Angry Men",
            rating: 9.0,
            image: "https://content.propstore.com/auction/posterauction2018/listings/84473/img04.jpg",
            year: 1957,
            votes: "0.96M",
            rank: 5
        }
    ];
      return (
        <div className='container mx-auto px-4 py-8'>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-8">
                <Trophy className="w-8 h-8 text-yellow-500" />
                <h1 className='text-3xl font-bold'>Top Rated Movies</h1>
            </motion.div>

            <div className='space-y-6'>
                {movies.map((movie, index) => (
                    <motion.div
                        key={movie.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}>
                        <Link to={`/movie/${movie.id}`}>
                            <div className='bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300'>
                                <div className='flex'>
                                    <div className='w-16 bg-yellow-500 flex items-center justify-center text-black font-bold text-xl'>
                                        #{movie.rank}
                                    </div>

                                    <div className='relative w-48'>
                                        <img
                                            src={movie.image}
                                            alt={movie.title}
                                            className='w-full h-full object-cover'
                                        />
                                    </div>

                                    <div className='flex-1 p-6'>
                                        <div className='flex items-center justify-between mb-2'>
                                            <h2 className='text-xl font-semibold text-gray-900 dark:text-white'>
                                                {movie.title}
                                            </h2>
                                            <div className='flex items-center gap-1 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full'>
                                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                                <span className='text-sm font-medium text-gray-900 dark:text-white'>
                                                    {movie.rating}
                                                </span>
                                            </div>
                                        </div>

                                        <div className='text-gray-400 dark:text-gray-200'>
                                            <span>{movie.year}</span>
                                            <span className='mx-2'>.</span>
                                            <span>{movie.votes}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Toprated
