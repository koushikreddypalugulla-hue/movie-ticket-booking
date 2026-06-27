export default function Ticket({ movie, theatre, screen, time, seats }) {
  return (
    <div className="ticket">
      <h1>🎟️ Booking Confirmed</h1>
      <h2>{movie.name}</h2>
      <p>{theatre}</p>
      <p>{screen} | {time}</p>
      <p>Seats: {seats.join(", ")}</p>
    </div>
  );
}