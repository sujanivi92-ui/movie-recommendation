import React, { useState } from 'react';
import MovieCard from './MovieCard';

const MovieList = () => {
  // Sample movies data
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi, Action",
      rating: 8.8,
      isTrending: true,
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2059&q=80"
    },
    {
      id: 2,
      title: "The Shawshank Redemption",
      genre: "Drama",
      rating: 9.3,
      isTrending: false,
      poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2025&q=80"
    },
    {
      id: 3,
      title: "The Dark Knight",
      genre: "Action, Crime, Drama",
      rating: 9.0,
      isTrending: true,
      poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
      id: 4,
      title: "Pulp Fiction",
      genre: "Crime, Drama",
      rating: 8.9,
      isTrending: false,
      poster: "https://images.unsplash.com/photo-1489599809505-f2d4c65055d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80"
    },
    {
      id: 5,
      title: "Forrest Gump",
      genre: "Drama, Romance",
      rating: 8.8,
      isTrending: true,
      poster: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
    },
    {
      id: 6,
      title: "The Matrix",
      genre: "Action, Sci-Fi",
      rating: 8.7,
      isTrending: false,
      poster: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
    }
  ]);

  // Sample user reviews for demonstration
  const userReviews = {
    1: "Mind-bending plot with incredible visuals!",
    2: "A masterpiece that gets better with every watch.",
    3: "Heath Ledger's performance is legendary.",
    5: "Heartwarming story that touches the soul."
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#0f172a', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ 
          color: '#f1f5f9', 
          fontSize: '2.5rem', 
          marginBottom: '10px',
          background: 'linear-gradient(90deg, #f59e0b, #dc2626)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          🎬 MovieFlix
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
          Discover your next favorite movie
        </p>
      </div>

      {/* Conditional rendering for empty movies */}
      {movies.length === 0 ? (
        <div style={{
          textAlign: 'center',
          color: '#94a3b8',
          fontSize: '1.5rem',
          marginTop: '50px'
        }}>
          🎭 No Movies Found
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {movies.map(movie => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              genre={movie.genre}
              rating={movie.rating}
              isTrending={movie.isTrending}
              poster={movie.poster}
            >
              {/* Custom user reviews as children */}
              {userReviews[movie.id] && (
                <div style={{ fontSize: '14px', color: '#475569' }}>
                  <strong>User Review:</strong> {userReviews[movie.id]}
                </div>
              )}
            </MovieCard>
          ))}
        </div>
      )}

      {/* Statistics */}
      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#1e293b',
        borderRadius: '12px',
        maxWidth: '800px',
        margin: '40px auto',
        color: '#f1f5f9'
      }}>
        <h3 style={{ textAlign: 'center', marginBottom: '15px' }}>📊 Collection Stats</h3>
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
              {movies.length}
            </div>
            <div>Total Movies</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
              {movies.filter(m => m.rating >= 8.5).length}
            </div>
            <div>Top Rated</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626' }}>
              {movies.filter(m => m.isTrending).length}
            </div>
            <div>Trending</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieList;