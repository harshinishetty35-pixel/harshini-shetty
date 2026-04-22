import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import FilterSort from './components/search/FilterSort';
import MovieGrid from './components/movie/MovieGrid';
import Footer from './components/layout/Footer';
import useDebounce from './hooks/useDebounce';
import { getPopularMovies, searchMovies, getGenres } from './api/tmdb';

function App() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search and Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('popularity.desc');
  
  const debouncedSearch = useDebounce(searchQuery, 700);

  // Initial Data Fetch (Genres and Popular Movies)
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [genreData, movieData] = await Promise.all([
          getGenres(),
          getPopularMovies()
        ]);
        setGenres(genreData.genres || []);
        setMovies(movieData.results || []);
      } catch (err) {
        setError('Failed to establish satellite connection.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  // Handle Search Execution
  useEffect(() => {
    const executeSearch = async () => {
      if (!debouncedSearch) {
        // If search is cleared, fetch popular movies again
        setIsLoading(true);
        try {
          const data = await getPopularMovies();
          setMovies(data.results || []);
        } catch (err) {
          setError('Failed to fetch movies.');
        } finally {
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const data = await searchMovies(debouncedSearch);
        setMovies(data.results || []);
      } catch (err) {
        setError('Error performing search.');
      } finally {
        setIsLoading(false);
      }
    };

    // Skip running this on initial mount if debounce is empty
    if (debouncedSearch !== undefined) {
      executeSearch();
    }
  }, [debouncedSearch]);

  // Client-side Sort and Filter Logic
  // Notes: In a real app we might pass these to the TMDB API `discover/movie` endpoint. 
  // Here we do client-side filtering on our result set if using mock data, or if we want instantaneous filter.
  const getProcessedMovies = () => {
    let result = [...movies];

    if (selectedGenre) {
      result = result.filter(m => m.genre_ids && m.genre_ids.includes(parseInt(selectedGenre)));
    }

    switch (sortBy) {
      case 'popularity.desc':
        // popularity doesn't exist on mock data, but we keep the switch for TMDB
        result.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
        break;
      case 'vote_average.desc':
        result.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0));
        break;
      case 'primary_release_date.desc':
        result.sort((a, b) => new Date(b.release_date || 0) - new Date(a.release_date || 0));
        break;
      case 'title.asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  };

  const processedMovies = getProcessedMovies();

  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main className="relative z-10 w-full overflow-hidden min-h-screen flex flex-col justify-between">
        <div>
          <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          
          <FilterSort 
            genres={genres}
            selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre}
            sortBy={sortBy} setSortBy={setSortBy} 
          />

          <MovieGrid movies={processedMovies} isLoading={isLoading} error={error} />
        </div>
        
        <Footer />
      </main>
    </div>
  );
}

export default App;
