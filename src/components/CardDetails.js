import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AnimesContext } from "../contexts/AnimesContext";

export default function CardDetails() {
  const animes = useContext(AnimesContext);
  const { id } = useParams();
  const anime = animes.find((anime) => anime.mal_id === parseInt(id));
  if (!anime) {
    return <div>Anime not found</div>;
  }

  return (
    <div style={{ backgroundColor: "#9000ffa9", padding: "20px" }}>
      <div className="card-details">
        <img src={anime.images.jpg.image_url} alt={anime.title} />
        <h2>{anime.title}</h2>
        <p>{anime.synopsis}</p>
        <p>Score : ⭐ {anime.score}</p>
        <p>Type : {anime.type}</p>
        <p>Episodes : {anime.episodes}</p>
        <p>Status : {anime.status}</p>
        <p>year : {anime.year || "N/A"}</p>
        {anime.trailer && anime.trailer.youtube_id ? (
          <div className="trailer">
            <iframe
              width="560"
              height="315"
              src={`https://www.youtube.com/embed/${anime.trailer.youtube_id}`}
              title="Anime Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <p>Trailer: Not available</p>
        )}
      </div>
    </div>
  );
}
