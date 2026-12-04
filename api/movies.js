module.exports = async function moviesHandler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ Error: "Method not allowed" });
  }

  const searchTerm = typeof req.query.s === "string" ? req.query.s.trim() : "";
  const imdbId = typeof req.query.i === "string" ? req.query.i.trim() : "";

  if ((!searchTerm && !imdbId) || (searchTerm && imdbId)) {
    return res.status(400).json({ Error: "Provide either a search term or an IMDb ID." });
  }

  if (searchTerm && searchTerm.length < 3) {
    return res.status(400).json({ Error: "Search with at least three characters." });
  }

  const apiKey = process.env.OMDB_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ Error: "Movie search is not configured." });
  }

  const url = new URL("https://www.omdbapi.com/");
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set(searchTerm ? "s" : "i", searchTerm || imdbId);

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(response.ok ? 200 : 502).json(data);
  } catch {
    return res.status(502).json({ Error: "Could not reach the movie data service." });
  }
};
