import "./shows.css";
import { tvShows } from "./data";

/** A navbar that allows users to choose between a list of shows */
export default function ShowSelection({ shows, setSelectedShow }) {
  return (
    <nav className="shows-nav">
      <ul className="shows-list">
        {shows.map((show) => (
          <li
            key={show.name}
            className={`${show}`}
            onClick={() => setSelectedShow(show)}
          >
            {show.name}
          </li>
        ))}
      </ul>
    </nav>
  );
}

//tvShow.name to access the names of shows
