import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [link, setLink] = useState("");

  async function submit() {
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    const data = await res.json();
    setLink(data.url);
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>Pastebin Lite</h1>
      <textarea rows={10} cols={50} onChange={e => setContent(e.target.value)} />
      <br />
      <button onClick={submit}>Create Paste</button>
      {link && <p>Shareable link: <a href={link}>{link}</a></p>}
    </main>
  );
}
