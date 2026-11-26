import "../styles/learn.css";
import { useNavigate, useParams } from "react-router-dom";
import { plastics } from "../data/plastics";

function LearnPlastic() {

  const { id } = useParams();
  const navigate = useNavigate();

  const plastic = plastics.find(
    (p) => p.id === Number(id)
  );

  // Safety check
  if (!plastic) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Plastic Not Found</h1>

        <button
          onClick={() => navigate("/home")}
        >
          Go Home
        </button>
      </div>
    );
  }

  const nextPlastic =
    plastic.id < plastics.length
      ? plastic.id + 1
      : 1;

  const meterWidth =
    plastic.recyclability === "HIGH"
      ? "90%"
      : plastic.recyclability === "MEDIUM"
      ? "60%"
      : "30%";

  return (
    <div className="learn-page">

      <div
        className="learn-header"
        style={{
          background: plastic.color
        }}
      >

        <div className="plastic-badge">
          ♻ Type {plastic.id}
        </div>

        <h1>{plastic.name}</h1>

        <h2>{plastic.type}</h2>

        <p>
          Example: {plastic.example}
        </p>

      </div>

      <div className="learn-content">

        <div className="recycle-meter">

          <h3>Recyclability</h3>

          <div className="meter-track">

            <div
              className="meter-fill"
              style={{
                width: meterWidth
              }}
            />

          </div>

          <p>{plastic.recyclability}</p>

        </div>

        <div className="info-card">

          <h3>Uses</h3>

          <ul>
            {plastic.uses.map((item) => (
              <li key={item}>
                {item}
              </li>
            ))}
          </ul>

        </div>

        <div className="info-card">

          <h3>Properties</h3>

          <div className="property-container">

            {plastic.properties.map(
              (property) => (

                <div
                  key={property}
                  className="property-badge"
                >
                  {property}
                </div>

              )
            )}

          </div>

        </div>

        <div className="button-group">

          <button
            className="primary-btn"
            onClick={() =>
              navigate("/home")
            }
          >
            ← Back
          </button>

          <button
            className="primary-btn"
            onClick={() =>
              navigate(
                `/plastic/${nextPlastic}`
              )
            }
          >
            Next →
          </button>

        </div>

      </div>

    </div>
  );
}

export default LearnPlastic;