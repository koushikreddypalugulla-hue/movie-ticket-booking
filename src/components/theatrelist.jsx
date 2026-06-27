import TheatreCard from "./theatrecard";

export default function TheatreList({ theatres, selectShow }) {
  return (
    <div>
      {theatres.map((t, i) => (
        <TheatreCard key={i} theatre={t} selectShow={selectShow} />
      ))}
    </div>
  );
}