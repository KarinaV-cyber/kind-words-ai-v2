
function CategorySelector({ selectedCategory, onCategoryChange }) {
  const categories = [
    { name: "Work Stress", emoji: "💼", theme: "blue" },
    { name: "Confidence", emoji: "✨", theme: "pink" },
    { name: "Relationships", emoji: "💗", theme: "rose" },
    { name: "Personal Growth", emoji: "🌱", theme: "green" },
    { name: "Motivation", emoji: "🔥", theme: "yellow" },
    { name: "Difficult Day", emoji: "🌈", theme: "lavender" }
  ];

  return (
    <section className="category-selector">
      <h2>What do you need encouragement for? ♡</h2>
      <p>Choose what feels right for you today.</p>

      <div className="category-options">
        {categories.map((category) => (
          <button
            key={category.name}
            type="button"
            className={`category-pill ${category.theme}`}
            onClick={() => onCategoryChange(category.name)}
            aria-pressed={selectedCategory === category.name}
          >
            <span className="category-emoji" aria-hidden="true">
              {category.emoji}
            </span>

            <span className="category-name">
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategorySelector;

