import { useContext, useEffect, useState } from "react";
import "./App.css";
import AnimeCard from "./components/AnimeCard";
import logo from "./photos/animes.png";
import { AnimesContext } from "./contexts/AnimesContext";
import { RestContext } from "./contexts/RestContext";
// MUI
import CircularProgress from "@mui/material/CircularProgress";
import FilterListIcon from "@mui/icons-material/FilterList";

function Home() {
  const [filter, setFilter] = useState("All");
  const animes = useContext(AnimesContext);
  const { query, setQuery, page, setPage, hasNextPage, loading } =
    useContext(RestContext);

  useEffect(() => {
    localStorage.setItem("currentPage", page);
  }, [page]);

  useEffect(() => {
    const savedPage = localStorage.getItem("currentPage");
    if (savedPage) {
      setPage(parseInt(savedPage));
    }
  }, [setPage]);

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    setPage(1);
    localStorage.setItem("currentPage", 1);
  };

  const filteredAnimes = [...animes];
  if (filter === "By Score") {
    filteredAnimes.sort((a, b) => b.score - a.score);
  } else if (filter === "By popularity") {
    filteredAnimes.sort((a, b) => a.popularity - b.popularity);
  }

  return (
    <div className="App">
      <header className="header">
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={logo}
            alt="logo"
            className="logo"
            style={{ width: "70px", height: "70px" }}
          />
          <div style={{ marginLeft: "10px" }}>
            <h2 style={{ color: "white", margin: "0" }}>KHALED</h2>
            <span style={{ color: "#ffd700" }}>ANIMES</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "rgba(255, 255, 255, 0.15)",
            borderRadius: "30px",
            margin: "0 10px",
            padding: "5px 15px",
            backdropFilter: "blur(5px)",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            transition: "0.3s",
          }}
        >
          <span style={{ marginRight: "8px", color: "white" }}>🔍</span>
          <input
            type="text"
            placeholder="Search anime..."
            value={query}
            onChange={handleSearchChange}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "white",
              fontSize: "16px",
              width: "200px",
            }}
          />
        </div>
      </header>

      <div className="center">
        <h1
          style={{
            color: "white",
            textAlign: "center",
            margin: "0px",
            fontFamily: "arial",
            background: "#1e0221e5",
            padding: "5px 15px",
            borderRadius: "10px",
          }}
        >
          Animes List
        </h1>
        <div className="filter">
          <FilterListIcon />
          <select
            style={{ textAlign: "center" }}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>By Score</option>
            <option>By popularity</option>
          </select>
        </div>
      </div>
      {loading && (
        <div style={{ margin: "20px", textAlign: "center" }}>
          <CircularProgress />
        </div>
      )}
      <div className="animes">
        {filteredAnimes.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>

      <div style={{ margin: "20px", textAlign: "center" }}>
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          ⬅️ Prev
        </button>

        <span style={{ fontWeight: "bold", fontSize: "16px" }}>
          Page {page}
        </span>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={!hasNextPage}
          style={{
            marginLeft: "10px",
            padding: "8px 16px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Next ➡️
        </button>
      </div>
    </div>
  );
}

export default Home;
