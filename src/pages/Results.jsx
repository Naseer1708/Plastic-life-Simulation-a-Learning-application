import "../styles/results.css";
import { useNavigate, useLocation } from "react-router-dom";

function Results() {

  const navigate = useNavigate();

  const location = useLocation();

  const score =
    location.state?.score || 0;

  let badge = "";
  let stars = "";

  if (score >= 50) {

    badge = "🏆 Eco Master";
    stars = "⭐⭐⭐⭐⭐";

  }

  else if (score >= 30) {

    badge = "🥈 Eco Warrior";
    stars = "⭐⭐⭐⭐";

  }

  else if (score >= 10) {

    badge = "🥉 Eco Learner";
    stars = "⭐⭐⭐";

  }

  else {

    badge = "🌱 Beginner";
    stars = "⭐";

  }

  return (

    <div className="results-page">

      <div className="results-card">

        <div className="trophy">

          🏆

        </div>

        <h1>
          Great Work!
        </h1>

        <h2>
          {badge}
        </h2>

        <div className="score-display">

          {score}

        </div>

        <p>
          Challenge Score
        </p>

        <div className="stars">

          {stars}

        </div>

        <div className="tips-card">

          <h3>
            Improvement Tips
          </h3>

          <ul>

            <li>
              Review plastic types regularly.
            </li>

            <li>
              Practice identifying real-world products.
            </li>

            <li>
              Keep improving your recycling knowledge.
            </li>

          </ul>

        </div>

        <div className="results-buttons">

          <button
            className="primary-btn"
            onClick={() =>
              navigate("/challenge")
            }
          >
            Retry
          </button>

          <button
            className="primary-btn"
            onClick={() =>
              navigate("/home")
            }
          >
            Go Home
          </button>

        </div>

      </div>

    </div>

  );
}

export default Results;