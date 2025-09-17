const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

// Load movie data once at startup
let movies = [];
try {
  const raw = fs.readFileSync(path.join(__dirname, "movies_metadata.json"), "utf8");
  // Some entries might be malformed; parse carefully
  movies = JSON.parse(raw);
  if (!Array.isArray(movies)) movies = [];
  console.log(`Loaded ${movies.length} movies into memory.`);
} catch (err) {
  console.error("Failed to load movies_metadata.json:", err);
  movies = [];
}

// Helper: simple search (title or overview)
function matchesQuery(movie, q) {
  if (!q) return true;
  q = q.toLowerCase();
  const title = (movie.title || movie.original_title || "").toString().toLowerCase();
  const overview = (movie.overview || "").toString().toLowerCase();
  return title.includes(q) || overview.includes(q);
}

// Enable CORS for development (so the frontend can fetch)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// A test route to make sure the server is up.
app.get("/api/ping", (request, response) => {
  console.log("❇️ Received GET request to /api/ping");
  response.send("pong!");
});

// GET /api/movies
// Query params: q (search), page (1-based), limit, sort (vote_average, release_date)
app.get("/api/movies", (request, response) => {
  console.log("❇️ Received GET request to /api/movies");
  const q = request.query.q || "";
  const page = Math.max(1, parseInt(request.query.page) || 1);
  const limit = Math.min(200, Math.max(5, parseInt(request.query.limit) || 20));

  // Filter
  let filtered = movies.filter(m => matchesQuery(m, q));

  // Simple sorting
  const sort = request.query.sort || "";
  if (sort === "vote_average") {
    filtered = filtered.sort((a,b) => (b.vote_average||0) - (a.vote_average||0));
  } else if (sort === "release_date") {
    filtered = filtered.sort((a,b) => {
      const da = new Date(a.release_date || 0).getTime() || 0;
      const db = new Date(b.release_date || 0).getTime() || 0;
      return db - da;
    });
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  response.json({
    total,
    page,
    limit,
    data: paged.map(m => ({
      id: m.id,
      title: m.title || m.original_title,
      release_date: m.release_date,
      overview: m.overview,
      poster_path: m.poster_path || m.poster,
      vote_average: m.vote_average
    }))
  });
});

// GET single movie
app.get("/api/movies/:id", (request, response) => {
  const id = request.params.id;
  const movie = movies.find(m => String(m.id) === String(id));
  if (!movie) {
    return response.status(404).json({ error: "Movie not found" });
  }
  response.json({ data: movie });
});

// Serve static build (for production)
const buildPath = path.join(__dirname, "..", "build");
if (fs.existsSync(buildPath)) {
  app.use(express.static(buildPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(buildPath, "index.html"));
  });
} else {
  console.log("⚠️ Build folder not found. Frontend static files will not be served by Express.");
}

const port = process.env.PORT || 3001;
const listener = app.listen(port, () => {
  console.log("❇️ Express server is running on port", listener.address().port);
});
