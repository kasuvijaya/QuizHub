import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Home.css";

function Home() {

  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [skill, setSkill] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/technologies/")
      .then(res => res.json())
      .then(data => {
        setSkills(data);
      });
  }, []);

  const startQuiz = () => {
    if (!skill) {
      alert("Please select a technology");
      return;
    }

    
    localStorage.setItem("technology", skill);

    navigate("/quiz");
  };

  return (
    <div className="home">

      <h1>Welcome to Quiz Participation</h1>

      <select onChange={(e) => setSkill(e.target.value)} value={skill}>
        <option value="">Select Technology</option>

        {skills.map((tech, index) => (
          <option key={index} value={tech}>{tech}</option>
        ))}
      </select>

      <button onClick={startQuiz}>Start Quiz</button>

    </div>
  );
}

export default Home;