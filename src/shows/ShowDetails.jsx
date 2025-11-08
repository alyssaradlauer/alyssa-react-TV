import "./shows.css";
import { useState } from "react";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  // if a show is not selected, render a message to select show
  if (!show) {
    return (
      <section className="show-details">
        <p>Select a show to learn more!</p>
      </section>
    );
  }
  return (
    <div className="show-details">
      <h2>Show: {show.name} </h2>
    </div>
  );
}
