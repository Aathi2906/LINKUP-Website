export default function Loading() {
  return (
    <main className="loading-screen" role="status" aria-live="polite">
      <div className="loading-mark">LDS</div>
      <div className="loading-copy"><span className="loading-line" /><p>Bringing the pieces together…</p></div>
    </main>
  );
}
