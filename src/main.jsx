import "./style.css";
import React, { useState } from "react";

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [tab, setTab] = useState("Home");

  const songs = [
  {
    title: "Midnight Dreams",
    artist: "Melodia Artist",
    color: "#7545a8",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Golden Moments",
    artist: "Melodia Artist",
    color: "#b36b45",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Lost in Rhythm",
    artist: "Melodia Artist",
    color: "#326d86",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    title: "Forever Young",
    artist: "Melodia Artist",
    color: "#9b4771",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }
];

  return (
    <div className="app">
      <header>
        <h1>🎵 melodia
          <audio controls preload="none" src={song.audio} />
      </header>

      <nav>
        {["Home", "Explore", "Library", "Premium"].map(item => (
          <button key={item} onClick={() => setTab(item)}
            className={tab === item ? "active" : ""}>
            {item}
          </button>
        ))}
      </nav>

      <main>
        {tab === "Home" && <>
          <h2>Your music. Your world.</h2>
          <p>Discover your next favourite sound.</p>
          <h3>Popular for you</h3>
          <div className="songs">
            {songs.map(song => (
              <div className="song" key={song.title}>
                <div className="cover" style={{background: song.color}}>♫</div>
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
                <button onClick={() => setPlaying(!playing)}>
                  {playing ? "Pause" : "Play"}
                </button>
              </div>
            ))}
          </div>
        </>}

        {tab === "Explore" && <h2>Explore new music</h2>}
        {tab === "Library" && <h2>Your music library</h2>}
        {tab === "Premium" && <>
          <h2>Unlock Melodia Premium</h2>
          <p>Enjoy an enhanced music experience.</p>
          <div className="plan">
            <h3>Monthly plan</h3>
            <h2>UGX 10,000 / month</h2>
            <p>Ad-free listening and premium features.</p>
            <button>Choose Monthly</button>
          </div>
          <div className="plan">
            <h3>Yearly plan</h3>
            <h2>UGX 100,000 / year</h2>
            <p>Premium access for a full year.</p>
            <button>Choose Yearly</button>
          </div>
        </>}
      </main>

      <footer>
        ♫ Enjoy listening to Melodia
      </footer>
    </div>
  );
      }
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<App />);
