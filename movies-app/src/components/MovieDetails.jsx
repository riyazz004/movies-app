import { createPortal } from "react-dom";

function MovieDetails({ movie, onClose }) {
  const modalRoot = document.getElementById("modal-root");

  if (!modalRoot) return null; 

 return createPortal(
  <div
    style={{
      position: "fixed",
      top: "20%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "black",
      padding: "20px",
      borderRadius: "10px",
      width: "500px",        
      maxHeight: "80vh",
      overflowY: "auto",
      zIndex: 9999,
      display: "flex",       
      gap: "20px"            
    }}
  >
    {/* Left: Movie Poster */}
    <img
      src={movie.Poster}
      alt={movie.Title}
      style={{ 
        width: "150px",        
        borderRadius: "8px",
        flexShrink: 0           
      }}
    />

    {/* Right: Movie Details */}
    <div style={{ flex: 1 }}> 
      <h2>{movie.Title}</h2>
      <p><b>Genre:</b> {movie?.Genre}</p>
      <p><b>Actors:</b> {movie?.Actors}</p>
      <p><b>Director:</b> {movie?.Director}</p>
      <p><b>IMDb:</b> {movie?.imdbRating}</p>
      <p>{movie.Plot}</p>
      <button onClick={onClose}>Close</button>
    </div>
  </div>,
  modalRoot
);
}

export default MovieDetails;