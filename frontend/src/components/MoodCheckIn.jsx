import { useState } from "react";
function MoodCheckIn({ name })  {
 const moods = ["Happy", "Sad", "Anxious"];
 const [thought, setThought] = useState("");
   const [mood, setMood] = useState("Not selected");
   const [submittedCheckIn, setSubmittedCheckIn] = useState(null);
   const [intensity, setIntensity] = useState(0);
function handleSubmit() {
  if (mood === "Not selected") {
    alert("Please select your mood.");
    return;
  }

  if (intensity === 0) {
    alert("Please select the intensity.");
    return;
  }

  if (thought.trim() === "") {
    alert("Please write what's on your mind first.");
    return;
  }

  const checkIn = {
    mood,
    intensity,
    thought
  };

  setSubmittedCheckIn(checkIn);
}
  return (
    <div>
      <h2>How are you feeling right now?</h2>
      <p>Hello {name}</p>
  {moods.map((item) => (
<button key={item} onClick={() => setMood(item)}>
    {item}
  </button>
))}
<p>Your mood: {mood}</p>
<p>How intense is this feeling?</p>

{[1, 2, 3, 4, 5].map((level) => (
  <button
    key={level}
    onClick={() => setIntensity(level)}
  >
    {level}
  </button>
))}

<p>Intensity: {intensity}/5</p>
   <textarea
  value={thought}
  onChange={(e) => setThought(e.target.value)}
  placeholder="What's going through your mind?"
/>
<button onClick={handleSubmit}>
  Submit
</button>
  {submittedCheckIn && (
        <div>
          <h3>Your Check-In</h3>
          <p>Mood: {submittedCheckIn.mood}</p>
          <p>Intensity: {submittedCheckIn.intensity}/5</p>
          <p>Thought: {submittedCheckIn.thought}</p>
        </div>
      )}
    </div>
  );
}

export default MoodCheckIn;