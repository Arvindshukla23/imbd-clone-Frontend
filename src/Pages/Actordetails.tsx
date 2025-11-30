import React from "react";
import { Award, Instagram, Star, Twitter } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const Actordetails = () => {
  const actors = [
    {
      id: 1,
      name: "Cillian Murphy",
      birthDate: "May 25, 1976",
      birthPlace: "Douglas, Cork, Ireland",
      nationality: "Irish",
      height: "5′ 9″ (approx. 1.75 m)",
      biography:
        "Cillian Murphy is an Irish actor and producer, known for his versatile performances on stage, in films and television. Born and raised in Cork, he started his career in theatre (debuting in the play 'Disco Pigs' in 1996), before moving to films. He rose to international fame after starring in the horror-thriller '28 Days Later' (2002), and later worked on several major films with director Christopher Nolan. Over the years he has become one of Hollywood’s most respected actors.",
      image:
        "https://static1.srcdn.com/wordpress/wp-content/uploads/2024/08/instar53504282.jpg",
      coverImage:
        "https://static1.srcdn.com/wordpress/wp-content/uploads/2024/08/instar53504282.jpg",
      awards: [
        {
          name: "Academy Award",
          year: 2024,
          category: "Best Actor – Motion Picture Drama",
          film: "Oppenheimer",
        },
        {
          name: "Screen Actors Guild Award",
          year: 2024,
          category: "Outstanding Performance by a Male Actor in a Leading Role",
          film: "Oppenheimer",
        },
        {
          name: "BAFTA Nomination",
          year: 2018,
          category: "Best Actor",
          film: "Call Me by Your Name",
        },
      ],
      socialMedia: {
        instagram: "https://instagram.com/tchalamet",
        twitter: "https://twitter.com/realchalamet",
        imdb: "https://www.imdb.com/name/nm3154303/",
      },
      knownFor: [
        {
          id: 1,
          title: "Oppenheimer",
          role: "J. Robert Oppenheimer",
          year: 2024,
          rating: 8.3,
          image:
            "https://posterspy.com/wp-content/uploads/2023/01/OPPENHEIMER_FINAL-min.jpg",
        },
        {
          id: 2,
          title: "Peaky Blinders",
          role: "Thomas Shelby",
          year: 2013,
          rating: 7.2,
          image:
            "https://starsmydestination.files.wordpress.com/2020/08/peaky_blinders_4.jpg",
        },
        {
          id: 3,
          title: "28 Days Later...",
          role: "Jim",
          year: 2002,
          rating: 8.0,
          image:
            "https://www.sonypictures.com.au/sites/australia/files/2024-12/28DL-P.jpg",
        },
      ],
      stats: {
        moviesCount: 18,
        totalAwards: 12,
        avgRating: 8.4,
        yearsActive: "2012-present",
      },
      upcomingProjects: [
        {
          title: "Bob Dylan Biopic",
          role: "Bob Dylan",
          status: "Pre-production",
          expectedRelease: "2025",
        },
      ],
    },
    {
      id: 5,
      name: "Keanu Reeves",
      birthDate: "September 2, 1964",
      birthPlace: "Beirut, Lebanon",
      nationality: "Canadian",
      height: "6′ 1″ (≈ 1.85 m)",
      biography: "Keanu Charles Reeves is a Canadian actor and musician, born in Beirut and raised in Toronto. He made his acting debut in the mid-1980s, and rose to worldwide fame through his roles in films like The Matrix (1999) and John Wick (2014–) — becoming one of the most beloved and iconic actors in Hollywood. Known for his versatility, Reeves has starred in a broad range of genres: sci-fi, action, drama and more. Outside acting, he's also known for humility, philanthropy, and playing bass in the band Dogstar.",
      image:
        "https://www.themoviedb.org/t/p/original/4D0PpNI0kmP58hgrwGC3wCjxhnm.jpg",
      coverImage:
        "https://www.themoviedb.org/t/p/original/4D0PpNI0kmP58hgrwGC3wCjxhnm.jpg",
      awards: [
        { name: "MTV Movie Award", year: 1992, category: "Most Desirable Male", film: "Point Break" },
        { name: "MTV Movie Award", year: 2000, category: "Best Male Performance", film: "The Matrix" },
        { name: "MTV Movie Award", year: 2000, category: "Best Fight", film: "The Matrix" },
        { name: "Bambi Award", year: 2008, category: "Best International Actor", film: "The Day the Earth Stood Still" },
        { name: "Inkpot Award", year: 2024, category: "Lifetime Contributions", film: null }
      ],
      socialMedia: {
        instagram: "https://instagram.com/zendaya",
        twitter: "https://twitter.com/zendaya",
        imdb: "https://www.imdb.com/name/nm3918035/",
      },
      knownFor: [
        {
          id: 4,
          title: "The Matrix",
          role: "Neo",
          year: 1999,
          rating: 8.8,
          image:
            "https://www.themoviedb.org/t/p/original/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg",
        },
        {
          id: 5,
          title: "John Wick",
          role: "John Wick",
          year: 2014,
          rating: 8.2,
          image:
            "https://static1.srcdn.com/wordpress/wp-content/uploads/2024/01/john-wick-franchise-poster.jpg",
        },
      ],
      stats: {
        moviesCount: 15,
        totalAwards: 14,
        avgRating: 8.2,
        yearsActive: "2010-present",
      },
      upcomingProjects: [
        {
          title: "Challengers",
          role: "Tashi Donaldson",
          status: "Post-production",
          expectedRelease: "2024",
        },
      ],
    },
  ];

  const { id } = useParams();
  const actor = actors.find((m) => m.id === Number(id)) || actors[0];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="relative h-[400px] mb-8 rounded-xl overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${actor.knownFor[0].image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80" />
        </div>
        <div className="relative h-full container flex items-end pb-8">
          <div className="flex items-end gap-8">
            <img
              src={actor.image}
              alt={actor.name}
              className="w-48 h-48 rounded-xl object-cover border-4 border-gray-900"
            />
            <div>
              <h1 className="text-4xl font-bold mb-4">{actor.name}</h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span>{actor.stats.avgRating} Average Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-500" />
                  <span>{actor.stats.totalAwards} Awards</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Sidebar */}
        <div>
          <div className="sticky top-24 space-y-6">
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="font-semibold mb-4">Personal Info</h2>
              <dl className="space-y-4">
                <div>
                  <dt className="text-gray-400">Born</dt>
                  <dd>{actor.birthDate}</dd>
                </div>
                <div>
                  <dt className="text-gray-400">Place of Birth</dt>
                  <dd>{actor.birthPlace}</dd>
                </div>
                <div>
                  <dt className="text-gray-400">Movies</dt>
                  <dd>{actor.stats.moviesCount} titles</dd>
                </div>
              </dl>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="font-semibold mb-4">Social Media</h2>
              <div className="flex gap-4">
                {actor.socialMedia.instagram && (
                  <a href={actor.socialMedia.instagram} className="text-gray-400 hover:text-white">
                    <Instagram className="w-6 h-6" />
                  </a>
                )}
                {actor.socialMedia.twitter && (
                  <a href={actor.socialMedia.twitter} className="text-gray-400 hover:text-white">
                    <Twitter className="w-6 h-6" />
                  </a>
                )}
                {actor.socialMedia.imdb && (
                  <a href={actor.socialMedia.imdb} className="text-gray-400 hover:text-white">
                    IMDb
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-2">
          {/* Biography */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Biography</h2>
            <p className="text-gray-300 text-lg leading-relaxed">{actor.biography}</p>
          </section>

          {/* Awards */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Awards & Nominations</h2>
            <div className="grid gap-4">
              {actor.awards.map((award, index) => (
                <div key={index} className="flex items-center gap-3 bg-gray-800 p-4 rounded-xl">
                  <Award className="w-5 h-5 text-yellow-500" />
                  <div>
                    <span className="font-semibold">{award.name}</span>
                    <span className="mx-2">|</span>
                    <span>{award.year}</span>
                    <p className="text-sm text-gray-400">
                      {award.category} - {award.film}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Known For */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Known For</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {actor.knownFor.map((movie) => (
                <Link key={movie.id} to={`/movie/${movie.id}`}>
                  <div className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform">
                    <div className="relative aspect-[2/3]">
                      <img
                        src={movie.image}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-black/60 px-2 py-1 rounded-md flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-yellow-500 font-medium">{movie.rating}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-1">{movie.title}</h3>
                      <p className="text-gray-400">as {movie.role}</p>
                      <p className="text-gray-500 text-sm">{movie.year}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Actordetails;
