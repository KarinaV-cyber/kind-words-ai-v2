


function Header() {
  return (
    <header className="header dreamy-header">

      {/* Decorative elements */}
      <div className="header-decorations" aria-hidden="true">
        <span className="floating-heart heart-one">♥</span>
        <span className="floating-heart heart-two">♥</span>
        <span className="floating-sparkle sparkle-one">✦</span>
        <span className="floating-sparkle sparkle-two">✧</span>
      </div>

      {/* App title and tagline */}
      <div className="brand-intro">
        <h1>Kind Words AI <span>♡</span></h1>
        <p>A little kindness goes a long way.</p>
      </div>

      {/* Koko mascot */}
      <div className="koko-image-container">
        <img
          src="/images/koko.png"
          alt="Koko, the Kind Words AI heart mascot"
          className="koko-image"
        />
      </div>

      {/* Koko's welcome message */}
      <div className="koko-message">
        <h2>Hi! I'm Koko!</h2>
        <span className="koko-love" aria-hidden="true">♡</span>
        <p>Let's find some kind words together!</p>
      </div>

    </header>
  );
}

export default Header;
