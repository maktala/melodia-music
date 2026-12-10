import "./style.css";
import { createClient } from "@supabase/supabase-js";
import React, { useState } from "react";

const supabaseUrl = "https://esxxwcerihqbqdhkzyvy.supabase.co";
const supabaseKey = "sb_publishable_BOsKBsr9jwOhrEq7Qb0Jvg_gCOPCZse";
const supabase = createClient(supabaseUrl, supabaseKey);
export default function App() {
  const [playing, setPlaying] = useState(false);
  const [tab, setTab] = useState("Home");
  const [accountMode, setAccountMode] = useState("Login");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
const [selectedPlan, setSelectedPlan] = useState("");
  const [phone, setPhone] = useState("");
const [paymentMethod, setPaymentMethod] = useState("MTN MoMo");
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
  async function handleAuth() {
    setAuthMessage("Please wait...");

    const result = accountMode === "Login"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });

    if (result.error) {
      setAuthMessage(result.error.message);
    } else if (accountMode === "Sign Up") {
      setAuthMessage("Account created! Check your email if confirmation is required.");
    } else {
      setAuthMessage("Login successful!");
    }
  }
  return (
    <div className="app">
      <header>
  <h1>🎵 Melodia</h1>
  <button onClick={() => setTab("Premium")}>Go Premium</button>
</header>

      <nav>
        {["Home", "Explore", "Library", "Premium", "Account"].map(item => (
          <button key={item} onClick={() => setTab(item)}
            className={tab === item ? "active" : ""}>
            {item}
          </button>
        ))}
      </nav>

      <main>
        {tab === "Account" && (
  <div className="plan">
    <h2>{accountMode}</h2>

    <button onClick={() => setAccountMode("Login")}>
      Login
    </button>

    <button onClick={() => setAccountMode("Sign Up")}>
      Sign Up
    </button>

    <input
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={e => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Create a password"
      value={password}
      onChange={e => setPassword(e.target.value)}
    />
    <p>{authMessage}</p>
    <button
  onClick={handleAuth}
  disabled={!email.trim() || !password.trim()}
>
      {accountMode === "Login" ? "Login" : "Create Account"}
    </button>
  </div>
)}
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
                <audio controls preload="none" src={song.audio} />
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
            <button onClick={() => setSelectedPlan("Monthly")}>
  Choose Monthly
</button>
          </div>
          <div className="plan">
            <h3>Yearly plan</h3>
            <h2>UGX 100,000 / year</h2>
            <p>Premium access for a full year.</p>
            <button onClick={() => setSelectedPlan("Yearly")}>
  Choose Yearly
</button>
            {selectedPlan && (
  <div className="plan">
    <h3>{selectedPlan} plan selected!</h3>
    <p>Enter your mobile money details to continue.</p>

<select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
  <option>MTN MoMo</option>
  <option>Airtel Money</option>
</select>

<input
  type="tel"
  placeholder="Enter your phone number"
  value={phone}
  onChange={e => setPhone(e.target.value)}
/>

<p>Amount: {selectedPlan === "Monthly" ? "UGX 10,000" : "UGX 100,000"}</p>

<button disabled={!phone.trim()}>
  Continue to payment
</button>
    <button onClick={() => setSelectedPlan("")}>
      Cancel selection
    </button>
  </div>
)}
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
