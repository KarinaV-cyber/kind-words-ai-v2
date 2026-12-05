
import { useState, useEffect } from "react";
import Header from "./components/Header";
import MoodSelector from "./components/MoodSelector";
import CategorySelector from "./components/CategorySelector";
import EncouragementCard from "./components/EncouragementCard";
import KindnessHub from "./components/KindnessHub";
import DailyEncouragement from "./components/DailyEncouragement";
import MyKindWords from "./components/MyKindWords";
import "./App.css";

function App() {
  const [selectedMood, setSelectedMood] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [activeView, setActiveView] = useState("home");
  // Load saved favorites from Local Storage
const [favorites, setFavorites] = useState(() => {
  try {
    const savedFavorites = localStorage.getItem("kindWordsFavorites");

    const parsedFavorites = savedFavorites
      ? JSON.parse(savedFavorites)
      : [];

    return Array.isArray(parsedFavorites) ? parsedFavorites : [];
  } catch (error) {
    console.error("Unable to load favorites:", error);
    return [];
  }
});

// Save favorites to Local Storage
useEffect(() => {
  try {
    localStorage.setItem(
      "kindWordsFavorites",
      JSON.stringify(favorites)
    );
  } catch (error) {
    console.error("Unable to save favorites:", error);
  }
}, [favorites]);

  return (
    <div className="app">
      <Header />

     <main className="dashboard">
  <section className="dashboard-main">

  <div hidden={activeView !== "home"}>
  <MoodSelector
    selectedMood={selectedMood}
    onMoodChange={setSelectedMood}
  />

  <CategorySelector
    selectedCategory={selectedCategory}
    onCategoryChange={setSelectedCategory}
  />

  <EncouragementCard
    mood={selectedMood}
    category={selectedCategory}
    favorites={favorites}
    setFavorites={setFavorites}
  />
</div>

    {activeView === "daily" && (
      <>
        <button
          type="button"
          className="back-button"
          onClick={() => setActiveView("home")}
        >
          ← Back to Home
        </button>

        <DailyEncouragement />
      </>
    )}
    {activeView === "favorites" && (
  <>
    <button
      type="button"
      className="back-button"
      onClick={() => setActiveView("home")}
    >
      ← Back to Home
    </button>

   <MyKindWords
  favorites={favorites}
  setFavorites={setFavorites}
/>
  </>
)}

  </section>

  <KindnessHub onViewChange={setActiveView} />
</main>
    </div>
  );
}

export default App;

