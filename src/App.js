import Home from "./Home";
import "./App.css";
import { useEffect, useState } from "react";
import { AnimesContext } from "./contexts/AnimesContext";
import { RestContext } from "./contexts/RestContext";
import axios from "axios";
import { Routes, Route } from "react-router-dom";
import CardDetails from "./components/CardDetails";

function App() {
  const [animes, setAnimes] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem("currentPage");
    return savedPage ? parseInt(savedPage, 10) : 1;
  });
  const [hasNextPage, setHasNextPage] = useState(true);

  useEffect(() => {
    const fetchAnimes = async () => {
      setLoading(true);
      try {
        const res = await axios.get("https://api.jikan.moe/v4/anime", {
          params: {
            q: query || "",
            page,
            limit: 24,
          },
        });
        console.log(res.data.data);
        setAnimes(res.data.data);
        setHasNextPage(res.data.pagination?.has_next_page);
      } catch (error) {
        console.error("فشل في جلب البيانات:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimes();
  }, [query, page]);

  useEffect(() => {
    localStorage.setItem("currentPage", page);
  }, [page]);

  return (
    <AnimesContext.Provider value={animes}>
      <RestContext.Provider
        value={{
          query,
          setQuery,
          loading,
          setLoading,
          page,
          setPage,
          hasNextPage,
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime/:id" element={<CardDetails />} />
        </Routes>
      </RestContext.Provider>
    </AnimesContext.Provider>
  );
}
export default App;
