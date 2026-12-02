
function MoodSelector({ selectedMood, onMoodChange }) {
  const moods = [
    { name: "Happy", emoji: "😊" },
    { name: "Anxious", emoji: "😟" },
    { name: "Sad", emoji: "😢" },
    { name: "Stressed", emoji: "😣" },
    { name: "Hopeful", emoji: "🌞" },
    { name: "Overwhelmed", emoji: "😵‍💫" }
  ];

  return (
    <section className="mood-selector">
      <h2>How are you feeling today? ♡</h2>
      <p>It's okay to feel whatever you're feeling.</p>

      <div className="mood-options">
        {moods.map((mood) => (
          <button
            key={mood.name}
            type="button"
            className="mood-card"
            onClick={() => onMoodChange(mood.name)}
            aria-pressed={selectedMood === mood.name}
          >
            <span className="mood-emoji" aria-hidden="true">
              {mood.emoji}
            </span>

            <span className="mood-name">
              {mood.name}
            </span>
          </button>
        ))}
      </div>

      <p className="mood-reassurance">
        Every feeling is welcome here. 💗
      </p>
    </section>
  );
}

export default MoodSelector;

