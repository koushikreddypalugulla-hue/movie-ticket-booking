export default function Payment({ movie, seats, nextStep }) {
  const total = seats.length * movie.price;

  return (
    <div className="app">
      <div className="payment-box">
        <h2>💳 Payment</h2>
        <p>{movie.name}</p>
        <p>Seats: {seats.join(", ")}</p>
        <h3>Total: ₹{total}</h3>

        <input placeholder="Card Number" />
        <input placeholder="Name" />
        <input placeholder="Expiry" />
        <input placeholder="CVV" />

        <button onClick={nextStep}>Pay Now</button>
      </div>
    </div>
  );
}