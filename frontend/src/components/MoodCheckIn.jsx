import { useState } from "react";
function MoodCheckIn({ name })  {
 const moods = ["Happy", "Sad", "Anxious"];
 const [thought, setThought] = useState("");
   const [mood, setMood] = useState("Not selected");
   const [submittedThought, setSubmittedThought] = useState("");
function handleSubmit() {
  if (thought.trim() === "") {
    alert("Please write what's on your mind first.");
    return;
  }

  setSubmittedThought(thought);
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
   <textarea
  value={thought}
  onChange={(e) => setThought(e.target.value)}
  placeholder="What's going through your mind?"
/>
<button onClick={handleSubmit}>
  Submit
</button>
<p>Submitted: {submittedThought}</p>

    </div>
    
  );
}

export default MoodCheckIn;