export default function SeatSelection({
  movie, theatre, screen, time,
  seats, toggleSeat, bookedSeats, next
}) {
  return (
    <div>
      <h2>{movie.name}</h2>
      <p>{theatre} | {screen} | {time}</p>

      <div className="screen">SCREEN</div>

      <div className="seats">
        {Array.from({ length: 200 }, (_, i) => i + 1).map(s => (
          <div key={s}
            className={`seat ${bookedSeats.includes(s)?"booked":""} ${seats.includes(s)?"selected":""}`}
            onClick={() => toggleSeat(s)}>
            {s}
          </div>
        ))}
      </div>

      <button onClick={next}>Proceed</button>
    </div>
  );
}