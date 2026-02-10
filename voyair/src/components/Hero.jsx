
import SearchBar from "./SearchBar";

function Hero() {
  return (
    <section className="hero-section">
      <div
        className="hero-bg-image"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80')",
        }}
      ></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text-animate">
          <h1 className="hero-title">
            <span className="glow-text">LUXURY</span> FLIGHT RESERVATION
          </h1>
          <p className="hero-subtitle">Experience Premium Travel Like Never Before</p>
        </div>
        <SearchBar />
      </div>
    </section>
  );
}

export default Hero;
