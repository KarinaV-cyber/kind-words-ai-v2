
import { useState, useEffect } from "react";

function EncouragementCard({
  mood,
  category,
  favorites,
  setFavorites
}) {
  const [personalContext, setPersonalContext] = useState("");
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [displayedMessage, setDisplayedMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");

 

  // Remember the mood and category used for the generated message
  const [generatedMood, setGeneratedMood] = useState("");
  const [generatedCategory, setGeneratedCategory] = useState("");

   
async function handleGenerate() {
 

  setIsLoading(true);
  setError("");
  setGeneratedMessage("");
  setDisplayedMessage("");
  setCopied(false);

  try {
    const response = await fetch("http://localhost:3001/api/kind-words", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    body: JSON.stringify({
  mood,
  category,
  personalContext,
}),
    });

    const data = await response.json();
  

    if (!response.ok) {
      throw new Error(data.error || "Unable to generate your message.");
    }

    setGeneratedMessage(data.reply);
    setGeneratedMood(mood);
    setGeneratedCategory(category);
    setIsTyping(true);

  } catch (error) {
    console.error("Error generating kind words:", error);
    setError(error.message);
  } finally {
    setIsLoading(false);
  }
}

  // Typewriter effect
  useEffect(() => {
    if (!isTyping || !generatedMessage) {
      return;
    }

    let index = 0;

    const interval = setInterval(() => {
      index++;

      setDisplayedMessage(generatedMessage.slice(0, index));

      if (index >= generatedMessage.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [generatedMessage, isTyping]);

  

  // Copy message
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
    } catch (error) {
      console.error("Unable to copy message:", error);
      alert("Sorry, we couldn't copy your message.");
    }
  }




  // Add or remove a favorite
  function handleToggleFavorite() {
    const existingFavorite = favorites.find(
      (favorite) =>
        favorite.message === generatedMessage &&
        favorite.mood === generatedMood &&
        favorite.category === generatedCategory
    );

    if (existingFavorite) {
      setFavorites((previousFavorites) =>
        previousFavorites.filter(
          (favorite) => favorite.id !== existingFavorite.id
        )
      );
    } else {
      const newFavorite = {
        id: Date.now(),
        mood: generatedMood,
        category: generatedCategory,
        message: generatedMessage
      };

      setFavorites((previousFavorites) => [
        ...previousFavorites,
        newFavorite
      ]);
    }
  }

 




  const isFavorite = favorites.some(
    (favorite) =>
      favorite.message === generatedMessage &&
      favorite.mood === generatedMood &&
      favorite.category === generatedCategory
  );

 
return (
    <section className="encouragement-card">

      <div className="personal-context">
        <label htmlFor="personalContext">
          What's on your mind? ♡
        </label>

        <p>
          Share a little about what you're going through,
          if you'd like.
        </p>

        <textarea
          id="personalContext"
          value={personalContext}
          onChange={(event) => setPersonalContext(event.target.value)}
          placeholder="I'm here to listen. Tell me what's on your heart..."
          rows="4"
          maxLength="1000"
        />

        <div className="context-footer">
          <small>Optional</small>
          <small>{personalContext.length} / 1000</small>
        </div>
      </div>


    
<button
  type="button"
  className={isLoading ? "generate-button is-loading" : "generate-button"}
  onClick={handleGenerate}
  disabled={!mood || !category || isTyping || isLoading}
>
  {isLoading
    ? "Finding kind words for you..."
    : isTyping
    ? "Writing your little note..."
    : "✨ Give Me Some Kind Words"}
</button>

<p className="generate-reassurance">
  A little kindness, made just for you. 💗
</p>

{error && (
  <p className="error-message">{error}</p>
)}

      {displayedMessage && (
  <div className="generated-message">
    <h3>💌 A little kindness from Koko</h3>
    <p>{displayedMessage}</p>

          {!isTyping && (
            <div className="message-actions">
              <button
                type="button"
                className="copy-button"
                onClick={handleCopy}
              >
                {copied ? "Copied! ✓" : "Copy Message"}
              </button>

              <button
                type="button"
                className={`favorite-button ${isFavorite ? "is-saved" : ""}`}
                onClick={handleToggleFavorite}
              >
               {isFavorite
  ? "♥ Saved to My Kind Words"
  : "♡ Save to My Kind Words"}
              </button>
            </div>
          )}
        </div>
      )}

     
      
    </section>
  );
}

export default EncouragementCard;

