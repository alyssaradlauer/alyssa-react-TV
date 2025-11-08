import { useState } from "react";
import ShowDetails from "./shows/ShowDetails.jsx";
import ShowSelection from "./shows/ShowSelection.jsx";
import { tvShows } from "./shows/data.js";

export default function App() {
  const [selectedShow, setSelectedShow] = useState();
  return (
    <>
      <header className="app-header">
        <p>React TV</p>
        <ShowSelection shows={tvShows} setSelectedShow={setSelectedShow} />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
