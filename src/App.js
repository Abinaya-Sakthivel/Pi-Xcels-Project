import React, { useState, useEffect } from "react";
import "./App.css";

function MovieList({ onSelect }) {
  const [q, setQ] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [sort, setSort] = useState("vote_average");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      const params = new URLSearchParams({ q, page, limit: 12, sort });
      const res = await fetch("/api/movies?" + params.toString());
      const payload = await res.json();
      if (!mounted) return;
      setMovies(payload.data || []);
      setTotal(payload.total || 0);
      setLoading(false);
    }
    load();
    return () => { mounted = false; };
  }, [q, page, sort]);

  return (
    <div className="movie-list">
      <div className="controls">
        <input placeholder="Search title or overview..." value={q} onChange={e => { setQ(e.target.value); setPage(1); }} />
        <select value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="">Relevance</option>
          <option value="vote_average">Top Rated</option>
          <option value="release_date">Newest</option>
        </select>
      </div>
      {loading ? <p>Loading movies…</p> : (
        <div className="grid">
          {movies.map(m => (
            <div key={m.id} className="card" onClick={()=>onSelect(m.id)}>
              <div className="card-title">{m.title}</div>
              <div className="card-meta">{m.release_date} • ⭐ {m.vote_average}</div>
              <div className="card-overview">{m.overview ? m.overview.slice(0,120)+'...' : ''}</div>
            </div>
          ))}
        </div>
      )}
      <div className="pagination">
        <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</button>
        <span>Page {page} • {total} results</span>
        <button onClick={()=>setPage(p=>p+1)} disabled={page*12>=total}>Next</button>
      </div>
    </div>
  );
}

function MovieDetails({ id, onClose }) {
  const [movie, setMovie] = useState(null);
  useEffect(()=>{
    if (!id) return;
    let mounted=true;
    (async ()=>{
      const res = await fetch("/api/movies/" + id);
      if (!mounted) return;
      const payload = await res.json();
      setMovie(payload.data);
    })();
    return ()=> mounted=false;
  },[id]);

  if (!id) return null;
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-inner" onClick={e=>e.stopPropagation()}>
        {!movie ? <p>Loading…</p> : (
          <div>
            <h2>{movie.title || movie.original_title} <small>({movie.release_date})</small></h2>
            <p><strong>Rating:</strong> {movie.vote_average} • <strong>Runtime:</strong> {movie.runtime} mins</p>
            <p>{movie.overview}</p>
            <pre className="raw-json">{JSON.stringify(movie, null, 2)}</pre>
            <button onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [selectedId, setSelectedId] = useState(null);
  return (
    <div className="App">
      <header className="App-header">
        <h1>Pi-Xcel Movies — Assignment</h1>
        <p className="sub">Small demo: search, sort, pagination, details. Built to impress: solid API + clean UI.</p>
      </header>
      <main>
        <MovieList onSelect={id=>setSelectedId(id)} />
        <MovieDetails id={selectedId} onClose={()=>setSelectedId(null)} />
      </main>
      <footer>
        <small>Tip: run <code>npm install</code> and <code>npm run development</code> to start both frontend & backend.</small>
      </footer>
    </div>
  );
}

export default App;
