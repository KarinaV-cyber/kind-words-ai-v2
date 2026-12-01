

function Header() {
  return (
    <header className="header">
      <div className="koko-welcome">
        <div className="koko-image-container">
          <img
            src="/images/koko.png"
            alt="Koko, the Kind Words AI heart mascot"
            className="koko-image"
          />
        </div>

        <div className="koko-message">
          <h1>Hi, I'm Koko! 💕</h1>
          <p>
            A little kindness goes a long way.
            Let's find some kind words together!
          </p>
        </div>
      </div>

      <h2>Kind Words AI</h2>
      <p>A little encouragement, just for you.</p>
    </header>
  );
}

export default Header;