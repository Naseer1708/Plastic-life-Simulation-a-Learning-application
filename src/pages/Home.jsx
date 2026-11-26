import "../styles/home.css";
import { useNavigate } from "react-router-dom";
import { plastics } from "../data/plastics";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home">

      <div className="welcome">

        <h1>
  Welcome Back
  <span className="welcome-emoji">
    😊
  </span>
</h1>

        <h2>Plastic Life Simulation</h2>

        <p>
          Learn about plastics and become
          an Eco Warrior.
        </p>

      </div>

      <div className="progress-card">

        <div>
          <div>

  <p>🔥 Daily Streak</p>

  <h2>7 Days</h2>

  <div className="progress-wrapper">

    <div className="progress-fill">

    </div>

  </div>

  <p className="progress-text">

    🌱 Eco Hero Progress

  </p>

</div>
        </div>

        <div>
          <p>♻ Eco Points</p>
          <h2>350</h2>
        </div>

      </div>

      <h2 className="section-title">
        Plastic Categories
      </h2>
      

      <div className="plastic-grid">

        {plastics.map((plastic) => (

          <div
            key={plastic.id}
            className="plastic-card"
            style={{
              background: plastic.color
            }}

            onClick={() =>
              navigate(`/plastic/${plastic.id}`)
            }

          >

            <div className="plastic-number">
              {plastic.id}
            </div>

            <h3>{plastic.name}</h3>

            <p>{plastic.example}</p>

            <div className="card-footer">

              <span>
                {plastic.type}
              </span>

              <span>
                →
              </span>

            </div>

          </div>

        ))}

      </div>
      <div className="bottom-nav">

  <div className="nav-item active">
    <span>🏠</span>
    <p>Home</p>
  </div>

  <div className="nav-item">
    <span>📖</span>
    <p>Learn</p>
  </div>

  <div
  className="nav-center"
  onClick={() => navigate("/challenge")}
>
  🏆
  </div>

  <div className="nav-item">
    <span>🎮</span>
    <p>Challenge</p>
  </div>

  <div className="nav-item">
    <span>👤</span>
    <p>Profile</p>
  </div>

</div>
    

    </div>

  );
}

export default Home;