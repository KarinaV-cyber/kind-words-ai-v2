import { useState } from "react";

function MyKindWords({ favorites, setFavorites }) {
    const [copiedFavoriteId, setCopiedFavoriteId] = useState(null);

// Copy a saved message
async function handleCopyFavorite(message, id) {
  try {
    await navigator.clipboard.writeText(message);
    setCopiedFavoriteId(id);
  } catch (error) {
    console.error("Unable to copy favorite:", error);
    alert("Sorry, we couldn't copy this message.");
  }
}

// Remove a saved message
function handleRemoveFavorite(id) {
  setFavorites((previousFavorites) =>
    previousFavorites.filter(
      (favorite) => favorite.id !== id
    )
  );
}
  return (
    <section className="my-kind-words">
      <h2>💌 My Kind Words</h2>

      <p>
        A little collection of words that touched
        your heart.
      </p>

      <p className="saved-message-count">
        ♡ {favorites.length}{" "}
        {favorites.length === 1
          ? "treasured message"
          : "treasured messages"}
      </p>

      {favorites.length === 0 ? (
       <div className="my-kind-words-empty">
  <img
    src="/images/koko-welcome.png"
    alt="Koko smiling and holding a blue heart"
    className="empty-koko-image"
  />

          <h3>Your little collection awaits</h3>

          <p>
            Whenever a message touches your heart,
            save it here so you can return to it
            whenever you need a little kindness.
          </p>

          <span>Love, Koko ♡</span>
        </div>
      ) : (
        <div className="saved-words-list">
          {favorites.map((favorite) => (
            <article
              className="saved-word-card"
              key={favorite.id}
            >
              <p className="saved-word-category">
                {favorite.mood} · {favorite.category}
              </p>

              <p className="saved-word-message">
                {favorite.message}
              </p>

              <span className="saved-word-signature">
                Love, Koko ♡
              </span>
              <div className="saved-word-actions">
  <button
    type="button"
    className="saved-word-copy"
    onClick={() =>
      handleCopyFavorite(favorite.message, favorite.id)
    }
  >
    {copiedFavoriteId === favorite.id
      ? "Copied! ✓"
      : "📋 Copy Message"}
  </button>

  <button
    type="button"
    className="saved-word-remove"
    onClick={() => handleRemoveFavorite(favorite.id)}
  >
    Remove
  </button>
</div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyKindWords;