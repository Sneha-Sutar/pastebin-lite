import { query } from "../../lib/db";

export default async function handler(req, res) {
  try {
    await query("SELECT 1");
    res.status(200).json({ ok: true });
  } catch {
    res.status(500).json({ ok: false });
  }
}
