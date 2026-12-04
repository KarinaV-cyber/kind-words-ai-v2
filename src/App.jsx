
import { useState } from "react";
import Header from "./components/Header";
import MoodSelector from "./components/MoodSelector";
import CategorySelector from "./components/CategorySelector";
import EncouragementCard from "./components/EncouragementCard";
import KindnessHub from "./components/KindnessHub";
import DailyEncouragement from "./components/DailyEncouragement";
import "./App.css";

function App() {
  const [selectedMood, setSelectedMood] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [activeView, setActiveView] = useState("home");

  return (
    <div className="app">
      <Header />

     <main className="dashboard">
  <section className="dashboard-main">

    {activeView === "home" && (
      <>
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
        />
      </>
    )}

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

  </section>

  <KindnessHub onViewChange={setActiveView} />
</main>
    </div>
  );
}

export default App;

