import { query } from "../../../lib/db";

export default async function handler(req, res) {
  const { id } = req.query;

  const result = await query("SELECT * FROM pastes WHERE id=$1", [id]);
  if (result.rows.length === 0) return res.status(404).json({ error: "Not found" });

  const paste = result.rows[0];

  const now =
    process.env.TEST_MODE === "1" && req.headers["x-test-now-ms"]
      ? new Date(Number(req.headers["x-test-now-ms"]))
      : new Date();

  if (paste.expires_at && now > paste.expires_at) {
    return res.status(404).json({ error: "Expired" });
  }

  if (paste.max_views !== null && paste.view_count >= paste.max_views) {
    return res.status(404).json({ error: "View limit exceeded" });
  }

  await query("UPDATE pastes SET view_count = view_count + 1 WHERE id=$1", [id]);

  res.status(200).json({
    content: paste.content,
    remaining_views:
      paste.max_views === null ? null : paste.max_views - paste.view_count - 1,
    expires_at: paste.expires_at,
  });
}
