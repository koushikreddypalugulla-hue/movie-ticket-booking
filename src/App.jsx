import { useState } from "react";
import "./App.css";

import { movies, theatreData, bookedSeats } from "./data";

import Navbar from "./components/Navbar";
import MovieList from "./components/movielist";
import TheatreList from "./components/theatrelist";
import SeatSelection from "./components/seatselection";
import Payment from "./components/Payment";
import Ticket from "./components/ticket";
import Footer from "./components/footer";

export default function App() {
  const [step, setStep] = useState("movie");

  const [movie, setMovie] = useState(null);
  const [theatre, setTheatre] = useState("");
  const [screen, setScreen] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState([]);

  // 🎯 Seat select logic
  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    setSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  // 🎬 STEP RENDERING
  const renderStep = () => {
    switch (step) {
      case "movie":
        return (
          <MovieList
            movies={movies}
            selectMovie={(m) => {
              setMovie(m);
              setStep("theatre");
            }}
          />
        );

      case "theatre":
        return (
          <TheatreList
            theatres={theatreData}
            selectShow={(t, s, tm) => {
              setTheatre(t);
              setScreen(s);
              setTime(tm);
              setStep("seat");
            }}
          />
        );

      case "seat":
        return (
          <SeatSelection
            movie={movie}
            theatre={theatre}
            screen={screen}
            time={time}
            seats={seats}
            toggleSeat={toggleSeat}
            bookedSeats={bookedSeats}
            next={() => setStep("payment")}
          />
        );

      case "payment":
        return (
          <Payment
            movie={movie}
            seats={seats}
            nextStep={() => setStep("ticket")}
          />
        );

      case "ticket":
        return (
          <Ticket
            movie={movie}
            theatre={theatre}
            screen={screen}
            time={time}
            seats={seats}
          />
        );

      default:
        return <h2>Something went wrong</h2>;
    }
  };

  return (
    <div className="app">
      {/* 🔝 Navbar */}
      <Navbar />

      {/* 🎬 Dynamic Content */}
      <div className="content">{renderStep()}</div>

      {/* 🔚 Footer */}
      <Footer />
    </div>
  );
}