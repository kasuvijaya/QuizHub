import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Quiz.css";

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const skill = localStorage.getItem("technology");

    if (!skill) {
      alert("No technology selected!");
      navigate("/home");
      return;
    }

    fetch(`http://127.0.0.1:8000/api/questions/?technology=${skill}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched Questions:", data);
        setQuestions(data);
      });
  }, [navigate]);

  // Store selected answer
  const selectOption = (qid, option) => {
    setAnswers((prev) => ({
      ...prev,
      [qid]: option,
    }));
  };

  // Submit quiz
  const submitQuiz = () => {
    let score = 0;

    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score++;
      }
    });

    localStorage.setItem("score", score);
    localStorage.setItem("total", questions.length);

    navigate("/result");
  };

  return (
    <div className="quiz">
      <h2>Quiz</h2>

      {questions.length === 0 ? (
        <p>No questions found for this technology.</p>
      ) : (
        questions.map((q, index) => (
          <div className="question-card" key={q.id}>
            <h3>
              {index + 1}. {q.question}
            </h3>

            <label>
              <input
                type="radio"
                name={q.id}
                onChange={() => selectOption(q.id, q.option1)}
              />
              {q.option1}
            </label>

            <label>
              <input
                type="radio"
                name={q.id}
                onChange={() => selectOption(q.id, q.option2)}
              />
              {q.option2}
            </label>

            <label>
              <input
                type="radio"
                name={q.id}
                onChange={() => selectOption(q.id, q.option3)}
              />
              {q.option3}
            </label>

            <label>
              <input
                type="radio"
                name={q.id}
                onChange={() => selectOption(q.id, q.option4)}
              />
              {q.option4}
            </label>
          </div>
        ))
      )}

      {questions.length > 0 && (
        <button className="submit-btn" onClick={submitQuiz}>
          Submit
        </button>
      )}
    </div>
  );
}

export default Quiz;