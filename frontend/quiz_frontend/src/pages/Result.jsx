import { useNavigate } from "react-router-dom";
import "./Result.css";

function Result(){

const navigate = useNavigate();

const score = localStorage.getItem("score");
const total = localStorage.getItem("total");


const profile = () => {
navigate("/Profile");
};

return(

<div className="result">

<h1>Thanks for Participation 🎉</h1>

<h2>Your Score</h2>

<p className="score">{score} / {total}</p>


<button onClick={profile}>Profile</button>

</div>

)

}

export default Result;