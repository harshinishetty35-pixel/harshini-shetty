import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

// Fallback mock data if API key is not present or fails
export const mockMovies = [
  {
    id: 1,
    title: 'Interstellar',
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', // Using real TMDB poster paths for realism if we can, else null
    vote_average: 8.6,
    release_date: '2014-11-05',
    overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    genre_ids: [12, 18, 878]
  },
  {
    id: 2,
    title: 'Inception',
    poster_path: '/oYuLEt3zVCKqA4GZJ3KqV2aF48Z.jpg',
    vote_average: 8.3,
    release_date: '2010-07-15',
    overview: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    genre_ids: [28, 878, 12]
  },
  {
    id: 3,
    title: 'The Matrix',
    poster_path: '/f89U3ADr1oiB1s9GvwJwB02xcUK.jpg',
    vote_average: 8.7,
    release_date: '1999-03-30',
    overview: 'Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.',
    genre_ids: [28, 878]
  },
  {
    id: 4,
    title: 'Blade Runner 2049',
    poster_path: '/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    vote_average: 8.0,
    release_date: '2017-10-04',
    overview: 'Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what\'s left of society into chaos.',
    genre_ids: [878, 18]
  },
  {
    id: 5,
    title: 'Arrival',
    poster_path: '/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg',
    vote_average: 7.9,
    release_date: '2016-11-10',
    overview: 'Taking place after alien crafts land around the world, an expert linguist is recruited by the military to determine whether they come in peace or are a threat.',
    genre_ids: [18, 878, 9648]
  },
  {
    id: 6,
    title: '2001: A Space Odyssey',
    poster_path: '/ve72VxNqjGM69Uky4WTo2bK6rfq.jpg',
    vote_average: 8.3,
    release_date: '1968-04-09',
    overview: 'Humanity finds a mysterious object buried beneath the lunar surface and sets off to find its origins with the help of HAL 9000, the world\'s most advanced super computer.',
    genre_ids: [878, 9648, 12]
  }
];

export const mockGenres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" }
];


const tmdbClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const getPopularMovies = async () => {
  if (!API_KEY) {
    return { results: mockMovies };
  }
  try {
    const response = await tmdbClient.get('/movie/popular');
    return response.data;
  } catch (error) {
    console.error("Error fetching popular movies", error);
    return { results: mockMovies }; // Fallback on error
  }
};

export const searchMovies = async (query) => {
  if (!API_KEY) {
    // Basic local filter on mock data
    const filtered = mockMovies.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
    return { results: filtered };
  }
  try {
    const response = await tmdbClient.get('/search/movie', {
      params: { query },
    });
    return response.data;
  } catch (error) {
    console.error("Error searching movies", error);
    return { results: mockMovies.filter(m => m.title.toLowerCase().includes(query.toLowerCase())) };
  }
};

export const getGenres = async () => {
  if (!API_KEY) {
    return { genres: mockGenres };
  }
  try {
    const response = await tmdbClient.get('/genre/movie/list');
    return response.data;
  } catch (error) {
    console.error("Error getting genres", error);
    return { genres: mockGenres };
  }
};

// Helper for poster image URLs
export const getPosterUrl = (posterPath, size = 'w500') => {
  if (!posterPath) return 'https://via.placeholder.com/500x750?text=No+Poster';
  return `https://image.tmdb.org/t/p/${size}${posterPath}`;
};
