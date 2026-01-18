import styles from "../CSS/QuizContainer.module.css";

function QuizContainer({ children }) {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className={`card shadow p-4 ${styles.card}`}>{children}</div>
    </div>
  );
}

export default QuizContainer;
