import styles from "../CSS/Result.module.css";

function Result({ score, total, restartQuiz }) {
  return (
    <div className={`text-center ${styles.result}`}>
      <h2> Quiz Completed</h2>
      <h4 className="my-3">
        Your Score: {score} / {total}
      </h4>

      <button className="btn btn-primary" onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;
