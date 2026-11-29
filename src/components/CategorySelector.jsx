
function CategorySelector({ selectedCategory, onCategoryChange }) {
  const categories = [
  { name: "Work Stress", emoji: "💼" },
  { name: "Confidence", emoji: "✨" },
  { name: "Relationships", emoji: "❤️" },
  { name: "Personal Growth", emoji: "🌱" },
  { name: "Motivation", emoji: "🔥" },
  { name: "Difficult Day", emoji: "🌈" }
];

  return (
    <section className="category-selector">
      <h2>What would you like encouragement for?</h2>
      <p>Choose a topic that's on your mind.</p>

      <div className="category-options">
       {categories.map((category) => (
  <button
    key={category.name}
    type="button"
    onClick={() => onCategoryChange(category.name)}
    aria-pressed={selectedCategory === category.name}
  >
    {category.emoji} {category.name}
  </button>
))}
      </div>

      {selectedCategory && (
        <p>Your selected category: {selectedCategory}</p>
      )}
    </section>
  );
}

export default CategorySelector;
