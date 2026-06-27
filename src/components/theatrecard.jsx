export default function TheatreCard({ theatre, selectShow }) {
  return (
    <div className="theatre">
      <h3>{theatre.name}</h3>
      {theatre.screens.map((s, i) => (
        <div key={i}>
          <b>{s.name}</b><br/>
          {s.timings.map(time => (
            <button key={time}
              onClick={() => selectShow(theatre.name, s.name, time)}>
              {time}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}