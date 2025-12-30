function ErrorMessage({ error }) {
  return (
    <div className="error-message flex-box">
      <img src="public\assets\message\not-found.png" alt="img" height="170px" />
      <div>
        <h1>{error}</h1>
      </div>
    </div>
  );
}
export default ErrorMessage;
