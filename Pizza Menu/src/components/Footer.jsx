export function Footer({ openHour, closeHour }) {
  const currentHour = new Date().getHours();
  const isOpen = currentHour >= openHour && currentHour <= closeHour;

  return (
    <footer className="footer">
      <div className="order">
        <p>{isOpen ? "We are open..Order Now" : "We are closed."}</p>

        {isOpen && <button className="btn">Order Now</button>}
      </div>
    </footer>
  );
}
