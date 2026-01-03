export async function getServerSideProps({ params, req }) {
  const res = await fetch(`${process.env.BASE_URL}/api/pastes/${params.id}`, {
    headers: req.headers,
  });

  if (!res.ok) return { notFound: true };

  const data = await res.json();
  return { props: { content: data.content } };
}

export default function Paste({ content }) {
  return (
    <pre style={{ whiteSpace: "pre-wrap", padding: 20 }}>
      {content}
    </pre>
  );
}
