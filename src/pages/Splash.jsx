import "../styles/splash.css";
import { useNavigate } from "react-router-dom";

function Splash() {
  const navigate = useNavigate();

  return (
    <div className="splash">
      <div className="splash-content">

        <div className="recycle-icon">
          ♻️
        </div>

        <h1>
          Plastic Life Simulation
        </h1>

        <p>
          Learn, Sort & Recycle Smartly
        </p>

        <button
 className="primary-btn"
 onClick={() => navigate("/home")}
>
 Get Started
</button>

      </div>
    </div>
  );
}

export default Splash;