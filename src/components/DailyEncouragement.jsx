import { useState } from "react";
import dailyMessages from "../data/dailyMessages";

function DailyEncouragement() {
  const [copied, setCopied] = useState(false);

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const dayNumber = Math.floor(
    Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    ) / 86400000
  );

  const messageIndex = dayNumber % dailyMessages.length;
  const dailyMessage = dailyMessages[messageIndex];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(dailyMessage);
      setCopied(true);
    } catch (error) {
      console.error("Unable to copy daily message:", error);
      alert("Sorry, we couldn't copy your message.");
    }
  }

  return (
    <section className="daily-encouragement">
      <h2>☀️ Your Daily Encouragement</h2>

      <p>A little sunshine for your soul.</p>

      <div className="daily-message">
        <time className="daily-date">
          {formattedDate}
        </time>

        <p>{dailyMessage}</p>

        <span>Love, Koko ♡</span>

        <div className="daily-actions">
          <button
            type="button"
            className="daily-copy-button"
            onClick={handleCopy}
          >
            {copied ? "Copied! ✓" : "📋 Copy Message"}
          </button>
        </div>
      </div>

      <p className="daily-goodbye">
        Come back tomorrow for another little moment
        of kindness. ♡
      </p>
    </section>
  );
}

export default DailyEncouragement;