import "../styles/challenge.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Challenge() {

  const navigate = useNavigate();

  const [score, setScore] = useState(0);

  const questions = [

    {
      item: "💧 Water Bottle",
      answer: "PET"
    },

    {
      item: "🥛 Milk Jug",
      answer: "HDPE"
    },

    {
      item: "🛠 PVC Pipe",
      answer: "PVC"
    },

    {
      item: "🛍 Plastic Bag",
      answer: "LDPE"
    },

    {
      item: "🥤 Bottle Cap",
      answer: "PP"
    },

    {
      item: "☕ Foam Cup",
      answer: "PS"
    }

  ];

  const [current, setCurrent] =
    useState(0);

  const plasticTypes = [

    "PET",
    "HDPE",
    "PVC",
    "LDPE",
    "PP",
    "PS"

  ];

  const checkAnswer = (selected) => {

    let newScore = score;

    if (
      selected ===
      questions[current].answer
    ) {

      newScore += 10;
      setScore(newScore);

    }

    if (
      current <
      questions.length - 1
    ) {

      setCurrent(current + 1);

    } else {

      navigate("/results", {
        state: {
          score: newScore
        }
      });

    }

  };

  return (

    <div className="challenge-page">

      <h1>
        ♻ Plastic Sorting Challenge
      </h1>

      <div className="score-card">

        <h2>
          Score: {score}
        </h2>

      </div>

      <div className="item-card">

        <h3>
          Which plastic type is this?
        </h3>

        <h2>
          {questions[current].item}
        </h2>

      </div>

      <div className="bin-grid">

        {plasticTypes.map(
          (plastic) => (

            <button
              key={plastic}
              className="bin-btn"
              onClick={() =>
                checkAnswer(plastic)
              }
            >

              {plastic}

            </button>

          )
        )}

      </div>

    </div>

  );
}

export default Challenge;