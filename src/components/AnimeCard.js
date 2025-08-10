import { Link } from "react-router-dom";
export default function AnimeCard({ anime }) {
  return (
    <div className="anime-card">
      <Link to={`/anime/${anime.mal_id}`} style={{ textDecoration: "none" }}>
        <img src={anime.images.jpg.image_url} alt={anime.title} />
        <h4>{anime.title}</h4>
        <p>{anime.description}</p>
        <p>Score : ⭐ {anime.score}</p>
      </Link>
    </div>
  );
}
