// LoadError: shown instead of a page when its content couldn't be loaded (offline, missing JSON, server down).
// The text lives here, not in JSON, because it must work exactly when the JSON can't be read.
// Example: if (failed) return <LoadError />;
export default function LoadError() {
  return (
    <section className="section">
      <div className="wrap center">
        <p className="lead">Sorry — this page couldn’t load. Please check your connection and refresh.</p>
      </div>
    </section>
  );
}
