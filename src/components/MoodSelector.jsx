
function MoodSelector({ selectedMood, onMoodChange }) {
 const moods = [
  { name: "Happy", emoji: "😊" },
  { name: "Stressed", emoji: "😣" },
  { name: "Overwhelmed", emoji: "😵‍💫" },
  { name: "Anxious", emoji: "😟" },
  { name: "Sad", emoji: "💙" },
  { name: "Hopeful", emoji: "🌱" }
];

  return (
    <section className="mood-selector">
      <h2>How are you feeling today?</h2>
      <p>Choose the feeling that best describes your day.</p>

      <div className="mood-options">
      {moods.map((mood) => (
  <button
    key={mood.name}
    type="button"
    onClick={() => onMoodChange(mood.name)}
    aria-pressed={selectedMood === mood.name}
  >
    {mood.emoji} {mood.name}
  </button>
))}
      </div>

      {selectedMood && <p>You selected: {selectedMood}</p>}
    </section>
  );
}

export default MoodSelector;
