function Loader() {
  return (
    <div
      className="loader-container"
      role="status"
      aria-live="polite"
    >
      <div
        className="loader"
        aria-hidden="true"
      ></div>

      <p>Loading Chat Support...</p>
    </div>
  );
}

export default Loader;