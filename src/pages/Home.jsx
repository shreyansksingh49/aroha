
import SearchBox from "../components/SearchBox";

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">

          <p className="eyebrow">
            YOUR HOME AWAY FROM HOME
          </p>

          <h1>
            Find a place that
            <br />
            <span>feels like home.</span>
          </h1>

          <p className="hero-description">
            Discover comfortable PGs and rooms that match your
            budget, location and lifestyle.
          </p>

          <SearchBox />

          <p className="hero-note">
            Find your space. Feel at home.
          </p>

        </div>
      </section>
    </main>
  );
}

export default Home;
