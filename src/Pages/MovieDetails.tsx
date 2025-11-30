import React from 'react'
import { Link, useParams } from 'react-router-dom';
import { Award, DollarSign, Globe } from 'lucide-react';

const MovieDetails = () => {
    const Movies = [
        {
            id: 1,
            title: "Oppenheimer",
            rating: 9.0,
            year: 2023,
            duration: "3h",
            genre: ["Biography", "Drama", "History"],
            director: "Christopher Nolan",
            description:
                "The story of J. Robert Oppenheimer, the theoretical physicist behind the development of the first atomic bomb, exploring his moral dilemmas, political pressure, and the consequences of his creation.",
            image:
                "https://c8.alamy.com/comp/2KEBWK7/oppenheimer-movie-poster-2KEBWK7.jpg",
            backdrop:
                "https://www.tvinsider.com/wp-content/uploads/2022/12/oppenheimer-movie.jpg",
            cast: [
                { id: 1, name: "Cillian Murphy", role: "J. Robert Oppenheimer", Image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Cillian_Murphy_at_the_London_premier_of_Steve_in_September_2025_Cropped.jpg", bio: "Cillian Murphy (/ˈkɪliən/ KILL-ee-ən;[1] born 25 May 1976) is an Irish actor. His works encompass both stage and screen, and his accolades include an Academy Award, a BAFTA Award, and a Golden Globe Award." },
                { id: 2, name: "Emily Blunt", role: "Kitty Oppenheimer", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Emily_Blunt_at_TIFF_2025_01_%28cropped%29.jpg/960px-Emily_Blunt_at_TIFF_2025_01_%28cropped%29.jpg", bio: "Emily Olivia Laura Blunt (born 23 February 1983) is a British actress. The recipient of several accolades, including a Golden Globe Award and two Screen Actors Guild Awards, in addition to nominations for an Academy Award and four British Academy Film Awards, Forbes ranked her as one of the highest-paid actresses in the world in 2020." },
                { id: 3, name: "Robert Downey Jr.", role: "Lewis Strauss", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Robert_Downey_Jr._2014_Comic-Con.jpg/960px-Robert_Downey_Jr._2014_Comic-Con.jpg", bio: "Robert John Downey Jr. (born April 4, 1965) is an American actor. Known for portraying charismatic and intelligent characters over a versatile range of films, he was named one of the greatest actors of the 21st century by The Independent. He was the highest-paid actor in Hollywood annually from 2013 to 2015, and is one of the highest-grossing actors of all time; his films as a leading actor have grossed over $14.3 billion worldwide." },
                { id: 4, name: "Florence Pugh", role: "Jean Tatlock", Image: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Florence_Pugh_at_the_2024_Toronto_International_Film_Festival_13_%28cropped_2_%E2%80%93_color_adjusted%29.jpg", bio: "Florence Pugh (/pjuː/ PEW;[1] born 3 January 1996) is an English actress. Her accolades include a British Independent Film Award, in addition to nominations for an Academy Award and three BAFTA Awards." }
            ],
            awards: ["Oscar Best Actor 2024", "Golden Globe Best Picture"],
            language: "English",
            boxOffice: "975.8 million",
            production_company: "Universal Pictures",
            release_date: "2023-07-21"
        },
        {
            id: 2,
            title: "John Wick: Chapter 4",
            rating: 8.2,
            year: 2023,
            duration: "2h 49m",
            genre: ["Action", "Thriller", "Crime"],
            director: "Chad Stahelski",
            description:
                "John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, he must face a powerful enemy with global alliances and forces that turn old friends into foes.",
            image:
                "https://m.media-amazon.com/images/S/pv-target-images/6d3d1461d50778271845ce7ec81ba2c5d76a20f7f84e5061cd099aabaedc77f9.jpg",
            backdrop:
                "https://cdn.theplaylist.net/wp-content/uploads/2023/02/16101411/John-Wick-4.jpg",
            cast: [
                { id: 5, name: "Keanu Reeves", role: "John Wick", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg/960px-Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg", bio: "Keanu Charles Reeves (/kiˈɑːnuː/ kee-AH-noo;[7] born September 2, 1964) is a Canadian[c] actor and musician. The recipient of numerous accolades in a career on screen spanning four decades, he is known for his leading roles in action films, his amiable public image, and his philanthropic efforts. In 2020, The New York Times ranked him as the fourth-greatest actor of the 21st century, and in 2022, Time magazine named him one of the 100 most influential people in the world." },
                { id: 6, name: "Donnie Yen", role: "Caine", Image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Donnie_Yen_20250323.jpg", bio: "Donnie Yen Chi-tan (Chinese: 甄子丹; Jyutping: jan1 zi2 daan1; pinyin: Zhēn Zǐdān; born 27 July 1963) is a Hong Kong actor, filmmaker, martial artist, and action director.[3][4] His accolades include three Golden Horse Awards and five Hong Kong Film Awards. He is best known for portraying Wing Chun grandmaster Ip Man in the Ip Man film series, namely Ip Man (2008), Ip Man 2 (2010), Ip Man 3 (2015), and Ip Man 4: The Finale (2019). He also served as a co-producer of the spin-off Master Z: Ip Man Legacy (2018)." },
                { id: 7, name: "Bill Skarsgård", role: "Marquis", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Bill_Skarsg%C3%A5rd_%2843573067882%29_%28cropped%29.jpg/960px-Bill_Skarsg%C3%A5rd_%2843573067882%29_%28cropped%29.jpg", bio: "Bill Istvan Günther Skarsgård (Swedish: [ˈbɪlː ˈskɑ̌ːʂɡoːɖ] ⓘ; born 9 August 1990) is a Swedish actor. He is best known for portraying Pennywise in the horror films It (2017) and It Chapter Two (2019) and the television series It: Welcome to Derry (2025–present) and Count Orlok in Nosferatu (2024). Skarsgård’s roles as monsters and other non-human characters have led him to be described as a creature actor by media sources.[1][2][3] He has received multiple awards and nominations, including a Satellite Award and a Berlinale Award. Films in which he has appeared have grossed over $1.8 billion worldwide." },
                { id: 8, name: "Laurence Fishburne", role: "Bowery King", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/National_Memorial_Day_Concert_2017_%2834117818524%29_%28cropped%29.jpg/960px-National_Memorial_Day_Concert_2017_%2834117818524%29_%28cropped%29.jpg", bio: "Laurence John Fishburne III[1][a] (born July 30, 1961) is an American actor. Throughout his career, he has gained recognition for his roles on stage and screen as militant and authoritative characters. Fishburne first came to prominence appearing in Apocalypse Now (1979) and achieved further recognition for his supporting role in Boyz n the Hood (1991). Later, he became known for portraying Morpheus in The Matrix trilogy (1999–2003) and the Bowery King in the John Wick film series (2017–)." }
            ],
            awards: ["People's Choice Best Action Film"],
            language: "English",
            boxoffice: "447.3 million",
            production_company: "Lionsgate",
            release_date: "2023-03-24"
        },
        {
            id: 3,
            title: "Spider-Man: Across the Spider-Verse",
            rating: 8.9,
            year: 2023,
            duration: "2h 20m",
            genre: ["Animation", "Action", "Adventure"],
            director: "Joaquim Dos Santos, Kemp Powers",
            description:
                "Miles Morales returns for another mind-bending adventure as he reunites with Gwen Stacy and faces a multiverse filled with Spider-People while a new threat emerges: The Spot.",
            image:
                "https://adrianvideoimage.com/wp-content/uploads/2023/05/Spider-Man-Across-the-Spider-Verse-Movie-Poster-scaled.jpg",
            backdrop:
                "https://adrianvideoimage.com/wp-content/uploads/2023/05/Spider-Man-Across-the-Spider-Verse-Movie-Poster-scaled.jpg",
            cast: [
                { id: 9, name: "Shameik Moore", role: "Miles Morales (Voice)", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Shameik_Moore_Photo_Op_GalaxyCon_Raleigh_2023.jpg/960px-Shameik_Moore_Photo_Op_GalaxyCon_Raleigh_2023.jpg", bio: 'Shameik Alti Moore[1] (born May 4, 1995) is an American actor and musician. He made his lead acting debut in Dope (2015), and is best known for voicing Miles Morales / Spider-Man in the animated Spider-Verse film series and for portraying Wu-Tang Clan member Raekwon in the Hulu series Wu-Tang: An American Saga.' },
                { id: 10, name: "Hailee Steinfeld", role: "Gwen Stacy (Voice)", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Hailee_Steinfeld_by_Gage_Skidmore.jpg/960px-Hailee_Steinfeld_by_Gage_Skidmore.jpg", bio: "Hailee Puring Steinfeld (born December 11, 1996)[2][3] is an American actress and singer. She had her breakthrough with the western film True Grit (2010), which earned her various accolades, including nominations for an Academy Award and a BAFTA Award." },

            ],
            awards: ["Best Animated Feature 2024"],
            language: "English",
            boxOffice: "690.5 million",
            production_company: "Sony Pictures Animation",
            release_date: "2023-06-02"
        },
        {
            id: 4,
            title: "Mission: Impossible – Dead Reckoning Part One",
            rating: 7.8,
            year: 2023,
            duration: "2h 43m",
            genre: ["Action", "Adventure", "Thriller"],
            director: "Christopher McQuarrie",
            description:
                "Ethan Hunt and the IMF team embark on their most dangerous mission yet: tracking down a terrifying new weapon that threatens all of humanity.",
            image:
                "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/08/mission-impossible-fall.jpg",
            backdrop:
                "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/08/mission-impossible-fall.jpg",
            cast: [
                { id: 11, name: "Tom Cruise", role: "Ethan Hunt", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Tom_Cruise-2428.jpg/960px-Tom_Cruise-2428.jpg", bio: "Thomas Cruise Mapother IV (born July 3, 1962) is an American actor and film producer. Regarded as a Hollywood icon,[1][2][3] he has received various accolades, including an Honorary Palme d'Or, an Academy Honorary Award, and three Golden Globe Awards, in addition to nominations for four competitive Academy Awards.[4][5] As of 2025, his films have grossed over $13.3 billion worldwide,[6] placing him among the highest-grossing actors of all time.[7] One of Hollywood's most bankable stars, he is consistently one of the world's highest-paid actors." },
                { id: 12, name: "Hayley Atwell", role: "Grace", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Hayley_Atwell-2771.jpg/960px-Hayley_Atwell-2771.jpg", bio: "Hayley Elizabeth Atwell (born 5 April 1982) is an English and American actress. After appearing in various West End productions, Atwell gained popularity for her roles in period dramas, appearing in the films Brideshead Revisited (2008), The Duchess (2008) and the miniseries The Pillars of the Earth (2010); for the latter two, she was nominated for a British Independent Film Award and a Golden Globe Award, respectively." },

            ],
            awards: ["Critics Choice Best Stunts Award"],
            language: "English",
            boxOffice: "571 million",
            production_company: "Paramount Pictures",
            release_date: "2023-07-12"
        },
        {
            id: 5,
            title: "Guardians of the Galaxy Vol. 3",
            rating: 8.1,
            year: 2023,
            duration: "2h 30m",
            genre: ["Action", "Adventure", "Comedy"],
            director: "James Gunn",
            description:
                "Peter Quill rallies his team to defend the universe and one of their own — a mission that, if unsuccessful, could mean the end of the Guardians forever.",
            image:
                "https://www.themoviedb.org/t/p/original/m6CasFMw1rcklHE0XVQKKIYRDGu.jpg",
            backdrop:
                "https://www.themoviedb.org/t/p/original/m6CasFMw1rcklHE0XVQKKIYRDGu.jpg",
            cast: [
                { id: 13, name: "Chris Pratt", role: "Peter Quill / Star-Lord", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Chris_Pratt_Jurassic_World_Fallen_Kingdom_Japan_Premiere_Red_Carpet_%283x4_cropped%29.jpg/960px-Chris_Pratt_Jurassic_World_Fallen_Kingdom_Japan_Premiere_Red_Carpet_%283x4_cropped%29.jpg", bio: "Christopher Michael Pratt (born June 21, 1979) is an American actor and film producer. His films as a leading actor have grossed over $14.1 billion worldwide, making him one of the highest-grossing film stars of all time. Pratt was one of the world's highest-paid actors annually from 2015 to 2017. Through starring in blockbuster franchises and big-budget films, he has established himself as one of Hollywood's most bankable stars." },
                { id: 14, name: "Zoe Saldana", role: "Gamora", Image: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Avatar_The_Way_of_Water_Tokyo_Press_Conference_Zoe_Salda%C3%B1a_%2852563432050%29_%28cropped2%29.jpg", bio: "Zoë Yadira Saldaña-Perego (/sɑːlˈdænjə/ sahl-DAN-yə,[2] Latin American Spanish: [ˈso.e salˈdaɲa]; née Saldaña Nazario; born June 19, 1978) is an American actress. Known primarily for her work in science fiction film franchises, she has starred in four of the seven highest-grossing films of all time, including the top three (Avatar, Avengers: Endgame and Avatar: The Way of Water). Films she has appeared in have grossed more than $15 billion worldwide and, as of 2024, she is the second highest-grossing lead actress and the highest-grossing actress overall.[3][4] Her accolades include an Academy Award, a BAFTA Award, a SAG Award, a Cannes Film Festival Award, and a Golden Globe Award. Time magazine named her one of the 100 most influential people in the world in 2023." },

            ],
            awards: ["MTV Best Team Performance"],
            language: "English",
            boxOffice: "845.6 million",
            production_company: "Marvel Studios",
            release_date: "2023-05-05"
        },
        {
            id: 6,
            title: "The Batman",
            rating: 8.5,
            year: 2022,
            duration: "2h 56m",
            genre: ["Action", "Crime", "Drama"],
            director: "Matt Reeves",
            description:
                "Batman uncovers corruption in Gotham while pursuing the sadistic killer known as the Riddler, testing his limits as both a vigilante and a detective.",
            image:
                "https://m.media-amazon.com/images/M/MV5BOTkwOTZlNWEtN2YxMS00MzY0LWExMzItN2RjMzYzZjFkZGJlXkEyXkFqcGc@._V1_.jpg",
            backdrop:
                "https://static1.moviewebimages.com/wordpress/wp-content/uploads/2025/01/mv5bztqxytaznjktzgq2mc00zdizlthmmzatotrlnzzmyzuwnmjhxkeyxkfqcgc-_v1_.jpg",
            cast: [
                { id: 15, name: "Robert Pattinson", role: "Bruce Wayne / Batman", Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Robert_Pattinson_at_Berlinale_2025.jpg/960px-Robert_Pattinson_at_Berlinale_2025.jpg", bio: "Robert Douglas Thomas Pattinson (born 13 May 1986) is an English actor. Known for starring in both major studio productions and independent films, he often portrays eccentric characters across a diverse range of genres. Pattinson has been ranked among the world's highest-paid actors and his works have grossed over $4.7 billion worldwide. In 2010, Time included him in its list of the 100 most influential people in the world, and he was also featured in the Forbes Celebrity 100." },
                { id: 16, name: "Zoë Kravitz", role: "Selina Kyle / Catwoman", Image: "https://upload.wikimedia.org/wikipedia/commons/3/32/Zoe_Kravitz_2020_dvna_studio.jpg", bio: "Zoë Isabella Kravitz (born December 1, 1988) is an American actress, singer, and filmmaker. She has received nominations for a Critics' Choice Award, a Primetime Emmy Award, and a Screen Actors Guild Award. In 2022, she was named by Time magazine as one of the 100 Most Influential People." },

            ],
            awards: ["BAFTA Best Cinematography"],
            language: "English",
            boxOffice: "772.32 million",
            production_company: "Warner Bros. Pictures",
            release_date: "2022-03-04"
        },




    ];
    const { id } = useParams();
    const movie = Movies.find((m) => m.id === Number(id)) || Movies[0];
    return (
        <div className="bg-black min-h-screen text-white">

            {/* ===== Top Section: Backdrop + Poster + Info ===== */}
            <div className="relative h-[90vh]">
                <div
                    className="absolute inset-0 bg-cover bg-center blur-sm"
                    style={{ backgroundImage: `url(${movie.backdrop || movie.image})` }}
                >
                    <div className="absolute inset-0 bg-black/70"></div>
                </div>

                <div className="relative container mx-auto px-4 flex items-end h-full pb-10">
                    <div className="grid md:grid-cols-3 gap-10 items-end">
                        <img
                            src={movie.image}
                            alt={movie.title}
                            className="rounded-xl shadow-2xl object-cover transform hover:scale-105 transition-transform duration-300 mr-auto"
                            style={{ width: "100%", maxWidth: "300px", height: "450px" }}
                        />

                        <div className="md:col-span-2 flex flex-col justify-end gap-4 mt-10">
                            <h1 className="text-5xl font-bold drop-shadow-lg">{movie.title}</h1>

                            <div className="flex gap-4 mt-2 items-center">
                                <span className="bg-yellow-500 px-3 py-1 rounded-lg font-semibold text-black">
                                    {movie.rating} ★
                                </span>
                                <span className="text-gray-300">{movie.year}</span>
                                <span className="text-gray-300">{movie.duration}</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-2">
                                {movie.genre.map((g, idx) => (
                                    <span
                                        key={idx}
                                        className="text-sm bg-gray-700/50 px-2 py-1 rounded-full"
                                    >
                                        {g}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== MAIN SECTION ===== */}
            <main className="bg-black py-12">
                <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* LEFT SIDE (Overview, Awards, Cast) */}
                    <div className="space-y-12 lg:col-span-2">

                        {/* Overview */}
                        <section className="p-6 rounded-xl bg-gray-900/90">
                            <h2 className="text-3xl font-bold mb-4 border-b border-yellow-500 inline-block pb-1">
                                Overview
                            </h2>
                            <p className="text-gray-300 text-lg leading-relaxed">{movie.description}</p>
                        </section>

                        {/* Awards */}
                        <section className="p-6 rounded-xl bg-gray-900/90">
                            <h2 className="text-3xl font-bold mb-6 border-b border-yellow-500 inline-block pb-1">
                                Awards & Recognition
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {movie.awards.map((award, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors"
                                    >
                                        <Award className="w-5 h-5 text-yellow-500" />
                                        <span className="text-gray-200">{award}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Top Cast */}
                        <section className="p-6 rounded-xl bg-gray-900/90">
                            <h2 className="text-3xl font-bold mb-6 border-b border-yellow-500 inline-block pb-1">
                                Top Cast
                            </h2>

                            <div className="grid sm:grid-cols-2 gap-6">
                                {movie.cast.map((actor) => (
                                    <Link
                                        key={actor.id}
                                        to={`/actor/${actor.id}`}
                                        className="flex gap-4 bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors"
                                    >
                                        <img
                                            src={actor.Image}
                                            alt={actor.name}
                                            className="w-24 h-24 rounded-xl object-cover"
                                        />
                                        <div>
                                            <h3 className="font-semibold text-lg mb-1">{actor.name}</h3>
                                            <p className="text-gray-400 mb-2">{actor.role}</p>
                                            <p className="text-sm text-gray-500 line-clamp-3">{actor.bio}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT SIDE (Sticky Movie Info) */}
                    <div className="sticky top-24 space-y-6 h-fit">
                        <div className="bg-gray-800/70 backdrop-blur-sm rounded-lg p-6">
                            <h3 className="font-semibold mb-4 text-xl border-b border-gray-600 pb-1">
                                Movie Info
                            </h3>

                            <dl className="space-y-4">
                                <div>
                                    <dt className="text-gray-400">Director</dt>
                                    <dd className="text-gray-200">{movie.director}</dd>
                                </div>

                                <div>
                                    <dt className="text-gray-400">Production Company</dt>
                                    <dd className="text-gray-200">{movie.production_company}</dd>
                                </div>

                                <div className="flex items-center gap-2">
                                    <dt className="text-gray-400">Box Office</dt>
                                    <dd className="flex items-center gap-1 text-green-400">
                                        <DollarSign className="w-4 h-4" /> {movie.boxOffice}
                                    </dd>
                                </div>

                                <div className="flex items-center gap-2">
                                    <dt className="text-gray-400">Language</dt>
                                    <dd className="flex items-center gap-1 text-blue-400">
                                        <Globe className="w-4 h-4" /> {movie.language}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default MovieDetails;
