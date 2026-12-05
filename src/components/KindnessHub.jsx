
function KindnessHub({ onViewChange }) {
  const hubItems = [
   {
  id: "daily",
  name: "Daily Encouragement",
  emoji: "☀️",
  description: "A little sunshine for your day.",
  theme: "sunshine"
},
    { id: "favorites",
      name: "My Kind Words",
      emoji: "💌",
      description: "Keep the words that touch your heart.",
      theme: "rose"
    },
    {
      name: "Growth Journey",
      emoji: "🌱",
      description: "Celebrate your little steps.",
      theme: "mint"
    },
    {
      name: "Encouragement Surprise",
      emoji: "🎁",
      description: "A little unexpected kindness.",
      theme: "sky"
    }
  ];

  return (
    <aside className="kindness-hub">
      <div className="hub-header">
        <h2>Kindness Hub ♡</h2>
        <p>Your little corner of happiness.</p>
      </div>

      <div className="hub-options">
        {hubItems.map((item) => (
         <button
  key={item.name}
  type="button"
  className={`hub-card ${item.theme}`}
  onClick={() => onViewChange(item.id)}
  disabled={!item.id}
>
            <span className="hub-emoji" aria-hidden="true">
              {item.emoji}
            </span>

            <span className="hub-card-content">
              <span className="hub-card-title">
                {item.name}
              </span>

              <span className="hub-card-description">
                {item.description}
              </span>
            </span>

            <span className="hub-arrow" aria-hidden="true">
              ›
            </span>
          </button>
        ))}
      </div>

      <div className="hub-koko-message">
       <img
  src="/images/koko-welcome.png"
  alt="Koko smiling and holding a blue heart"
  className="hub-koko-image"
/>

        <h3>Little steps count, too!</h3>
        <p>I'm cheering for you, always.</p>

        <span className="koko-signature">
          Love, Koko ♡
        </span>
      </div>
    </aside>
  );
}

export default KindnessHub;
