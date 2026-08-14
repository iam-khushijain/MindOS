import { useState } from "react";
import Button from "./components/Button";
import MoodCheckIn from "./components/MoodCheckIn";
function App() {
  const appName = "MindOS";
  const tagline = "Your AI Companion for Healing, Focus & Growth";

  const [mood, setMood] = useState("Not selected");

  return (
    <>
      <h1>Welcome to {appName}</h1>

      <p>{tagline}</p>

      <Button text="Get Started" />
      <Button text="Talk to AI" />

      <h2>How are you feeling?</h2>

      <button onClick={() => setMood("Happy")}>
        😊 Happy
      </button>

      <button onClick={() => setMood("Anxious")}>
        😰 Anxious
      </button>

      <button onClick={() => setMood("Calm")}>
        😌 Calm
      </button>

      <p>Your mood: {mood}</p>
      <MoodCheckIn />
    </>
  );
}

export default App;