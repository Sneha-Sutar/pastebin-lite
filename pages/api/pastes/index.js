import { nanoid } from "nanoid";
import { query } from "../../../lib/db";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { content, ttl_seconds, max_views } = req.body;

  if (!content || typeof content !== "string" || content.trim() === "") {
    return res.status(400).json({ error: "Invalid content" });
  }

  if (ttl_seconds !== undefined && (!Number.isInteger(ttl_seconds) || ttl_seconds < 1)) {
    return res.status(400).json({ error: "Invalid ttl_seconds" });
  }

  if (max_views !== undefined && (!Number.isInteger(max_views) || max_views < 1)) {
    return res.status(400).json({ error: "Invalid max_views" });
  }

  const id = nanoid(8);
  const now = new Date();
  const expiresAt = ttl_seconds ? new Date(now.getTime() + ttl_seconds * 1000) : null;

  await query(
    `INSERT INTO pastes (id, content, created_at, expires_at, max_views)
     VALUES ($1, $2, $3, $4, $5)`,
    [id, content, now, expiresAt, max_views || null]
  );

  res.status(201).json({
    id,
    url: `${process.env.BASE_URL}/p/${id}`,
  });
}
