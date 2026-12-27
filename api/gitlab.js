// GitLab's calendar endpoint sends no CORS headers, so the browser cannot read it directly.
module.exports = async (req, res) => {
  try {
    const r = await fetch("https://gitlab.com/users/kasasa22/calendar.json", {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`GitLab responded ${r.status}`);
    const days = await r.json();
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json(days);
  } catch (e) {
    res.status(502).json({ error: "GitLab activity is unavailable" });
  }
};
