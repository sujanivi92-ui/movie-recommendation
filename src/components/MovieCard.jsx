import React from 'react';

const MovieCard = ({ 
  title, 
  genre, 
  rating, 
  isTrending, 
  poster,
  children 
}) => {
  // Conditional styling for high ratings
  const ratingStyle = {
    color: rating >= 8.0 ? '#f59e0b' : '#6b7280',
    fontWeight: rating >= 8.0 ? 'bold' : 'normal',
    fontSize: rating >= 8.0 ? '18px' : '16px'
  };

  // Generate star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating / 2);
    const halfStar = rating % 2 >= 1;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (halfStar) {
      stars.push('½');
    }
    
    return stars.join('');
  };

  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      padding: '16px',
      margin: '12px',
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      maxWidth: '300px',
      transition: 'transform 0.2s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
    }}
    >
      {/* Trending Badge */}
      {isTrending && (
        <div style={{
          backgroundColor: '#dc2626',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold',
          position: 'absolute',
          marginTop: '-8px',
          marginLeft: '-8px'
        }}>
          🔥 Trending
        </div>
      )}

      {/* Movie Poster */}
      <img 
        src={poster} 
        alt={title}
        style={{
          width: '100%',
          height: '400px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '12px'
        }}
      />

      {/* Movie Title */}
      <h3 style={{
        margin: '8px 0',
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#1f2937'
      }}>
        {title}
      </h3>

      {/* Genre */}
      <p style={{
        color: '#6b7280',
        fontSize: '14px',
        marginBottom: '8px'
      }}>
        {genre}
      </p>

      {/* Rating with Stars */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '12px'
      }}>
        <span style={ratingStyle}>
          {renderStars(rating)} ({rating}/10)
        </span>
        
        {/* Rating Badge */}
        {rating >= 8.5 ? (
          <span style={{
            backgroundColor: '#10b981',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            Top Rated
          </span>
        ) : rating >= 7.0 ? (
          <span style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px'
          }}>
            Good
          </span>
        ) : (
          <span style={{
            backgroundColor: '#6b7280',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px'
          }}>
            Average
          </span>
        )}
      </div>

      {/* Custom Children Content (User Reviews) */}
      {children && (
        <div style={{
          borderTop: '1px solid #e5e7eb',
          paddingTop: '12px',
          marginTop: '12px'
        }}>
          {children}
        </div>
      )}
    </div>
  );
};

export default MovieCard;